import React, { useState, useEffect } from 'react';
import { Ship, Navigation, Thermometer, Droplets, MapPin, Radio, RefreshCw, PlusCircle, Clock, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';
import { getSupabaseClient, isClientSupabaseConfigured } from '../lib/supabaseClient';

export interface ShipmentItem {
  id?: string;
  user_id?: string;
  tracking_number: string;
  vessel_name: string;
  origin: string;
  destination: string;
  status: 'BOOKED' | 'IN_TRANSIT' | 'CUSTOMS_CLEARANCE' | 'DELIVERED' | 'DELAYED' | string;
  eta: string;
  temperature_c?: number;
  humidity_pct?: number;
  container_id?: string;
  lat?: number;
  lng?: number;
  created_at?: string;
  updated_at?: string;
}

interface RealtimeShipmentMonitorProps {
  triggerToast?: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

export const RealtimeShipmentMonitor: React.FC<RealtimeShipmentMonitorProps> = ({ triggerToast }) => {
  const [shipments, setShipments] = useState<ShipmentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [isLiveConnected, setIsLiveConnected] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);

  // Status Update Modal State
  const [selectedShipment, setSelectedShipment] = useState<ShipmentItem | null>(null);
  const [newStatus, setNewStatus] = useState<string>('IN_TRANSIT');
  const [statusNotes, setStatusNotes] = useState<string>('');

  // New Shipment Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [vesselName, setVesselName] = useState('MSC Oscar (V.242A)');
  const [originPort, setOriginPort] = useState('Jawaharlal Nehru Port (JNPT), India');
  const [destinationPort, setDestinationPort] = useState('Port of Hamburg, Germany');
  const [containerId, setContainerId] = useState('MSCU-9928120');

  // Load from local storage cache if offline or initial load helper
  const loadCachedShipments = () => {
    try {
      const cached = localStorage.getItem('tradenavigator_shipments_cache');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && Array.isArray(parsed.shipments)) {
          setShipments(parsed.shipments);
          if (parsed.timestamp) {
            setLastSyncTime(new Date(parsed.timestamp).toLocaleTimeString());
          }
          return true;
        }
      }
    } catch (e) {
      console.warn("Failed to parse cached shipments:", e);
    }
    return false;
  };

  const fetchShipments = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/shipments');
      const data = await res.json();
      if (data.success && Array.isArray(data.shipments)) {
        setShipments(data.shipments);
        const syncTime = new Date().toISOString();
        setLastSyncTime(new Date(syncTime).toLocaleTimeString());
        // Save critical tracking data into local storage cache
        localStorage.setItem('tradenavigator_shipments_cache', JSON.stringify({
          shipments: data.shipments,
          timestamp: syncTime
        }));
      } else {
        loadCachedShipments();
      }
    } catch (err) {
      console.error("Failed to load shipments from network, falling back to offline local storage cache:", err);
      loadCachedShipments();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Listen for online / offline events
    const handleOnline = () => {
      setIsOffline(false);
      fetchShipments();
      if (triggerToast) {
        triggerToast("Network Restored", "Internet connection re-established. Re-syncing live shipments.", "success");
      }
    };
    const handleOffline = () => {
      setIsOffline(true);
      loadCachedShipments();
      if (triggerToast) {
        triggerToast("Offline Mode Active", "Viewing cached tracking updates from local storage.", "warning");
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    fetchShipments();

    // Setup Supabase Realtime Subscription
    const client = getSupabaseClient();
    if (client && navigator.onLine) {
      try {
        const channel = client
          .channel('public:shipments')
          .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'shipments' },
            (payload) => {
              console.log('Realtime Shipment Payload:', payload);
              setIsLiveConnected(true);
              fetchShipments(); // refresh data automatically

              if (payload.eventType === 'UPDATE' && triggerToast) {
                const updated = payload.new as ShipmentItem;
                triggerToast(
                  "Realtime Shipment Update",
                  `Shipment ${updated.tracking_number} status changed to ${updated.status}`,
                  "info"
                );
              } else if (payload.eventType === 'INSERT' && triggerToast) {
                const inserted = payload.new as ShipmentItem;
                triggerToast(
                  "New Shipment Registered",
                  `Shipment ${inserted.tracking_number} onboard ${inserted.vessel_name}`,
                  "success"
                );
              }
            }
          )
          .subscribe((status) => {
            if (status === 'SUBSCRIBED') {
              setIsLiveConnected(true);
            }
          });

        return () => {
          client.removeChannel(channel);
        };
      } catch (e) {
        console.warn("Supabase Realtime subscription error:", e);
      }
    } else {
      setIsLiveConnected(false);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleUpdateStatusSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedShipment) return;

    try {
      const res = await fetch(`/api/shipments/${selectedShipment.tracking_number}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, notes: statusNotes })
      });

      const data = await res.json();
      if (data.success) {
        if (triggerToast) {
          triggerToast("Status Updated", `Shipment ${selectedShipment.tracking_number} marked as ${newStatus}`, "success");
        }
        setSelectedShipment(null);
        setStatusNotes('');
        fetchShipments();
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const handleAddShipmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/shipments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vessel_name: vesselName,
          origin: originPort,
          destination: destinationPort,
          container_id: containerId,
          status: 'IN_TRANSIT'
        })
      });

      const data = await res.json();
      if (data.success) {
        if (triggerToast) {
          triggerToast("Shipment Added", `Tracking Number: ${data.shipment.tracking_number}`, "success");
        }
        setShowAddModal(false);
        fetchShipments();
      }
    } catch (err) {
      console.error("Failed to create shipment:", err);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'IN_TRANSIT':
        return (
          <span style={{
            background: 'rgba(59, 130, 246, 0.2)',
            border: '1px solid #3B82F6',
            color: '#93C5FD',
            padding: '3px 10px',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4
          }}>
            <Ship size={12} />
            IN TRANSIT
          </span>
        );
      case 'CUSTOMS_CLEARANCE':
        return (
          <span style={{
            background: 'rgba(245, 158, 11, 0.2)',
            border: '1px solid #F59E0B',
            color: '#FDE68A',
            padding: '3px 10px',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4
          }}>
            <ShieldCheck size={12} />
            CUSTOMS CLEARANCE
          </span>
        );
      case 'DELIVERED':
        return (
          <span style={{
            background: 'rgba(34, 197, 94, 0.2)',
            border: '1px solid #22C55E',
            color: '#86EFAC',
            padding: '3px 10px',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4
          }}>
            <CheckCircle2 size={12} />
            DELIVERED
          </span>
        );
      default:
        return (
          <span style={{
            background: 'rgba(148, 163, 184, 0.2)',
            border: '1px solid #94A3B8',
            color: '#CBD5E1',
            padding: '3px 10px',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4
          }}>
            <Clock size={12} />
            {status}
          </span>
        );
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      borderRadius: 20,
      border: '1px solid #334155',
      padding: 24,
      color: '#FFFFFF',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4)'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #0284C7, #0369A1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Ship size={24} color="#FFFFFF" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
                Real-Time Ocean Container Tracking Dashboard
              </h3>
              {isLiveConnected ? (
                <span style={{
                  fontSize: 10,
                  fontWeight: 700,
                  background: 'rgba(34, 197, 94, 0.2)',
                  border: '1px solid #22C55E',
                  color: '#4ADE80',
                  padding: '2px 8px',
                  borderRadius: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <Radio size={10} className="animate-pulse" />
                  SUPABASE REALTIME ACTIVE
                </span>
              ) : (
                <span style={{
                  fontSize: 10,
                  fontWeight: 700,
                  background: 'rgba(59, 130, 246, 0.2)',
                  border: '1px solid #3B82F6',
                  color: '#60A5FA',
                  padding: '2px 8px',
                  borderRadius: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <Radio size={10} />
                  LIVE DATABASE SYNC
                </span>
              )}
            </div>
            <p style={{ fontSize: 12, color: '#94A3B8', margin: 0, marginTop: 2 }}>
              PostgreSQL replication powered by Supabase Realtime WebSocket subscriptions
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Offline Caching Status Badge */}
          {isOffline ? (
            <span style={{
              fontSize: 11,
              fontWeight: 700,
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid #EF4444',
              color: '#FCA5A5',
              padding: '6px 12px',
              borderRadius: 10,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6
            }}>
              <AlertTriangle size={14} />
              OFFLINE MODE (Local Cache)
            </span>
          ) : (
            <span style={{
              fontSize: 11,
              fontWeight: 600,
              color: '#94A3B8',
              background: '#1E293B',
              padding: '6px 12px',
              borderRadius: 10,
              border: '1px solid #334155',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6
            }}>
              <ShieldCheck size={14} color="#10B981" />
              Cached locally {lastSyncTime ? `(${lastSyncTime})` : ''}
            </span>
          )}

          <button
            onClick={fetchShipments}
            disabled={loading}
            style={{
              padding: '8px 14px',
              borderRadius: 10,
              background: '#334155',
              color: '#FFFFFF',
              border: 'none',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            style={{
              padding: '8px 14px',
              borderRadius: 10,
              background: 'linear-gradient(135deg, #10B981, #059669)',
              color: '#FFFFFF',
              border: 'none',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}
          >
            <PlusCircle size={14} />
            Add Shipment
          </button>
        </div>
      </div>

      {/* Shipment Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        {shipments.map((shipment) => (
          <div
            key={shipment.tracking_number}
            style={{
              background: '#1E293B',
              border: '1px solid #334155',
              borderRadius: 16,
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.2)'
            }}
          >
            {/* Top Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: 11, fontFamily: 'monospace', color: '#60A5FA', fontWeight: 700 }}>
                  {shipment.tracking_number}
                </span>
                <h4 style={{ fontSize: 15, fontWeight: 700, margin: 0, marginTop: 2, color: '#FFFFFF' }}>
                  {shipment.vessel_name}
                </h4>
              </div>
              {getStatusBadge(shipment.status)}
            </div>

            {/* Route Line */}
            <div style={{
              background: '#0F172A',
              borderRadius: 12,
              padding: '12px 14px',
              border: '1px solid #334155',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8
            }}>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 10, color: '#94A3B8', textTransform: 'uppercase', fontWeight: 700 }}>Origin</span>
                <p style={{ fontSize: 11, fontWeight: 700, margin: 0, color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {shipment.origin}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#38BDF8' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#38BDF8' }} />
                <div style={{ width: 24, height: 2, background: 'linear-gradient(90deg, #38BDF8, #818CF8)' }} />
                <Ship size={14} />
                <div style={{ width: 24, height: 2, background: 'linear-gradient(90deg, #818CF8, #34D399)' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#34D399' }} />
              </div>

              <div style={{ flex: 1, textAlign: 'right' }}>
                <span style={{ fontSize: 10, color: '#94A3B8', textTransform: 'uppercase', fontWeight: 700 }}>Destination</span>
                <p style={{ fontSize: 11, fontWeight: 700, margin: 0, color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {shipment.destination}
                </p>
              </div>
            </div>

            {/* Container Telemetry Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              <div style={{ background: '#0F172A', padding: '8px 10px', borderRadius: 8, border: '1px solid #334155' }}>
                <span style={{ fontSize: 10, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Thermometer size={12} color="#F43F5E" /> Temp
                </span>
                <p style={{ fontSize: 12, fontWeight: 700, margin: 0, marginTop: 2, color: '#FDA4AF' }}>
                  {shipment.temperature_c ?? 4.2}°C
                </p>
              </div>

              <div style={{ background: '#0F172A', padding: '8px 10px', borderRadius: 8, border: '1px solid #334155' }}>
                <span style={{ fontSize: 10, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Droplets size={12} color="#38BDF8" /> Humidity
                </span>
                <p style={{ fontSize: 12, fontWeight: 700, margin: 0, marginTop: 2, color: '#7DD3FC' }}>
                  {shipment.humidity_pct ?? 62.0}%
                </p>
              </div>

              <div style={{ background: '#0F172A', padding: '8px 10px', borderRadius: 8, border: '1px solid #334155' }}>
                <span style={{ fontSize: 10, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={12} color="#A7F3D0" /> ETA
                </span>
                <p style={{ fontSize: 11, fontWeight: 700, margin: 0, marginTop: 2, color: '#A7F3D0' }}>
                  {new Date(shipment.eta).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Container Ref & Update Button */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 6 }}>
              <span style={{ fontSize: 11, color: '#64748B' }}>
                Container: <strong style={{ color: '#94A3B8' }}>{shipment.container_id || 'MSCU-889021'}</strong>
              </span>

              <button
                onClick={() => {
                  setSelectedShipment(shipment);
                  setNewStatus(shipment.status);
                }}
                style={{
                  padding: '6px 12px',
                  borderRadius: 8,
                  background: '#334155',
                  color: '#FFFFFF',
                  border: 'none',
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4
                }}
              >
                Update Status
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Shipment Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: 16
        }}>
          <div style={{
            background: '#0F172A',
            border: '1px solid #334155',
            borderRadius: 16,
            maxWidth: 450,
            width: '100%',
            padding: 24,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)'
          }}>
            <h3 style={{ margin: 0, marginBottom: 16, fontSize: 16, fontWeight: 800 }}>
              Register Container Shipment
            </h3>
            <form onSubmit={handleAddShipmentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Vessel Name & Voyage</label>
                <input
                  type="text"
                  required
                  value={vesselName}
                  onChange={e => setVesselName(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#1E293B', border: '1px solid #334155', color: '#FFFFFF', fontSize: 12, boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Origin Port</label>
                <input
                  type="text"
                  required
                  value={originPort}
                  onChange={e => setOriginPort(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#1E293B', border: '1px solid #334155', color: '#FFFFFF', fontSize: 12, boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Destination Port</label>
                <input
                  type="text"
                  required
                  value={destinationPort}
                  onChange={e => setDestinationPort(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#1E293B', border: '1px solid #334155', color: '#FFFFFF', fontSize: 12, boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Container ID / ISO Code</label>
                <input
                  type="text"
                  required
                  value={containerId}
                  onChange={e => setContainerId(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#1E293B', border: '1px solid #334155', color: '#FFFFFF', fontSize: 12, boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 12 }}>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  style={{ padding: '8px 16px', borderRadius: 8, background: 'transparent', border: '1px solid #475569', color: '#94A3B8', fontSize: 12, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '8px 16px', borderRadius: 8, background: '#10B981', border: 'none', color: '#FFFFFF', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
                >
                  Register Shipment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Update Shipment Status Modal */}
      {selectedShipment && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: 16
        }}>
          <div style={{
            background: '#0F172A',
            border: '1px solid #334155',
            borderRadius: 16,
            maxWidth: 420,
            width: '100%',
            padding: 24,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)'
          }}>
            <h3 style={{ margin: 0, marginBottom: 8, fontSize: 16, fontWeight: 800 }}>
              Update Shipment Status
            </h3>
            <p style={{ fontSize: 12, color: '#94A3B8', margin: 0, marginBottom: 16 }}>
              {selectedShipment.tracking_number} ({selectedShipment.vessel_name})
            </p>

            <form onSubmit={handleUpdateStatusSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Select New Status</label>
                <select
                  value={newStatus}
                  onChange={e => setNewStatus(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#1E293B', border: '1px solid #334155', color: '#FFFFFF', fontSize: 12 }}
                >
                  <option value="BOOKED">BOOKED</option>
                  <option value="IN_TRANSIT">IN_TRANSIT</option>
                  <option value="CUSTOMS_CLEARANCE">CUSTOMS_CLEARANCE</option>
                  <option value="DELIVERED">DELIVERED</option>
                  <option value="DELAYED">DELAYED</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Status Notes / Inspection Remark</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Container cleared German customs at Port of Hamburg."
                  value={statusNotes}
                  onChange={e => setStatusNotes(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#1E293B', border: '1px solid #334155', color: '#FFFFFF', fontSize: 12, boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 12 }}>
                <button
                  type="button"
                  onClick={() => setSelectedShipment(null)}
                  style={{ padding: '8px 16px', borderRadius: 8, background: 'transparent', border: '1px solid #475569', color: '#94A3B8', fontSize: 12, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '8px 16px', borderRadius: 8, background: '#2563EB', border: 'none', color: '#FFFFFF', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
                >
                  Publish Realtime Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
