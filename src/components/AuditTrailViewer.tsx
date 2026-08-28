import React, { useState, useEffect } from 'react';
import { Shield, Lock, Search, Filter, RefreshCw, CheckCircle2, AlertTriangle, Info, Clock, User, Globe, FileText, Download, PlusCircle } from 'lucide-react';

export interface AuditLogItem {
  id?: string;
  log_id: string;
  user_id: string;
  user_email?: string;
  action_type: string;
  entity_type: string;
  entity_id?: string;
  details: string;
  ip_address?: string;
  user_agent?: string;
  severity?: 'INFO' | 'SUCCESS' | 'WARNING' | 'CRITICAL' | string;
  created_at: string;
}

interface AuditTrailViewerProps {
  onRecordNewAction?: (actionData: Partial<AuditLogItem>) => void;
  triggerToast?: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

export const AuditTrailViewer: React.FC<AuditTrailViewerProps> = ({
  onRecordNewAction,
  triggerToast
}) => {
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [actionFilter, setActionFilter] = useState<string>('ALL');

  // Manual Log Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newActionType, setNewActionType] = useState('SECURITY_AUDIT');
  const [newEntityType, setNewEntityType] = useState('UserAccount');
  const [newDetails, setNewDetails] = useState('');
  const [newSeverity, setNewSeverity] = useState('INFO');

  const fetchAuditLogs = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/audit-logs');
      const data = await res.json();
      if (data.success && Array.isArray(data.logs)) {
        setLogs(data.logs);
      }
    } catch (e) {
      console.error("Failed to load audit logs:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuditLogs();
  }, []);

  const handleManualRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDetails.trim()) return;

    try {
      const res = await fetch('/api/audit-logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'usr_101',
          userEmail: 'rajesh.kumar@spiceworld.in',
          actionType: newActionType,
          entityType: newEntityType,
          details: newDetails,
          severity: newSeverity
        })
      });

      const data = await res.json();
      if (data.success) {
        if (triggerToast) {
          triggerToast("Audit Log Recorded", "Security audit entry appended to database audit trail.", "success");
        }
        setShowAddModal(false);
        setNewDetails('');
        fetchAuditLogs();
      }
    } catch (err) {
      console.error("Failed to submit audit log:", err);
    }
  };

  const filteredLogs = logs.filter(log => {
    const query = (searchQuery || '').toLowerCase();
    const matchesSearch =
      (log.log_id || '').toLowerCase().includes(query) ||
      (log.action_type || '').toLowerCase().includes(query) ||
      (log.details || '').toLowerCase().includes(query) ||
      (log.user_email || '').toLowerCase().includes(query);

    const matchesSeverity = severityFilter === 'ALL' || log.severity === severityFilter;
    const matchesAction = actionFilter === 'ALL' || log.action_type === actionFilter;

    return matchesSearch && matchesSeverity && matchesAction;
  });

  const getSeverityBadge = (severity?: string) => {
    switch (severity?.toUpperCase()) {
      case 'SUCCESS':
        return (
          <span style={{
            background: 'rgba(34, 197, 94, 0.15)',
            border: '1px solid #22C55E',
            color: '#86EFAC',
            padding: '2px 8px',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4
          }}>
            <CheckCircle2 size={12} />
            SUCCESS
          </span>
        );
      case 'WARNING':
        return (
          <span style={{
            background: 'rgba(245, 158, 11, 0.15)',
            border: '1px solid #F59E0B',
            color: '#FDE68A',
            padding: '2px 8px',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4
          }}>
            <AlertTriangle size={12} />
            WARNING
          </span>
        );
      case 'CRITICAL':
        return (
          <span style={{
            background: 'rgba(239, 68, 68, 0.2)',
            border: '1px solid #EF4444',
            color: '#FCA5A5',
            padding: '2px 8px',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4
          }}>
            <Shield size={12} />
            CRITICAL
          </span>
        );
      default:
        return (
          <span style={{
            background: 'rgba(59, 130, 246, 0.15)',
            border: '1px solid #3B82F6',
            color: '#93C5FD',
            padding: '2px 8px',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4
          }}>
            <Info size={12} />
            INFO
          </span>
        );
    }
  };

  const exportAuditReportJson = () => {
    const jsonString = JSON.stringify(logs, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TradeNavigator_Audit_Trail_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    if (triggerToast) {
      triggerToast("Audit Log Exported", "Downloaded JSON security audit trail report.", "info");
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
            background: 'linear-gradient(135deg, #6366F1, #4F46E5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Shield size={24} color="#FFFFFF" />
          </div>
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
              Security Audit Trail & Compliance Monitoring
            </h3>
            <p style={{ fontSize: 12, color: '#94A3B8', margin: 0, marginTop: 2 }}>
              Immutable database tracking for document uploads, profile updates, and trade actions
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            onClick={fetchAuditLogs}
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
            Refresh Trail
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            style={{
              padding: '8px 14px',
              borderRadius: 10,
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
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
            Log Action
          </button>

          <button
            onClick={exportAuditReportJson}
            style={{
              padding: '8px 14px',
              borderRadius: 10,
              background: 'rgba(16, 185, 129, 0.2)',
              border: '1px solid #10B981',
              color: '#86EFAC',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}
          >
            <Download size={14} />
            Export JSON
          </button>
        </div>
      </div>

      {/* Filter Controls */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 12,
        marginBottom: 20,
        background: '#1E293B',
        padding: 12,
        borderRadius: 12,
        border: '1px solid #334155'
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={16} color="#64748B" style={{ position: 'absolute', left: 12, top: 10 }} />
          <input
            type="text"
            placeholder="Search action, user, or details..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px 8px 36px',
              borderRadius: 8,
              background: '#0F172A',
              border: '1px solid #334155',
              color: '#FFFFFF',
              fontSize: 12,
              boxSizing: 'border-box'
            }}
          />
        </div>

        {/* Severity Filter */}
        <div>
          <select
            value={severityFilter}
            onChange={e => setSeverityFilter(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: 8,
              background: '#0F172A',
              border: '1px solid #334155',
              color: '#FFFFFF',
              fontSize: 12,
              boxSizing: 'border-box'
            }}
          >
            <option value="ALL">All Severities</option>
            <option value="INFO">INFO</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="WARNING">WARNING</option>
            <option value="CRITICAL">CRITICAL</option>
          </select>
        </div>

        {/* Action Type Filter */}
        <div>
          <select
            value={actionFilter}
            onChange={e => setActionFilter(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: 8,
              background: '#0F172A',
              border: '1px solid #334155',
              color: '#FFFFFF',
              fontSize: 12,
              boxSizing: 'border-box'
            }}
          >
            <option value="ALL">All Action Types</option>
            <option value="DOCUMENT_UPLOAD">DOCUMENT_UPLOAD</option>
            <option value="PROFILE_UPDATE">PROFILE_UPDATE</option>
            <option value="SHIPMENT_CREATED">SHIPMENT_CREATED</option>
            <option value="SHIPMENT_STATUS_UPDATE">SHIPMENT_STATUS_UPDATE</option>
            <option value="PDF_DOCUMENT_EXPORT">PDF_DOCUMENT_EXPORT</option>
            <option value="SECURITY_AUDIT">SECURITY_AUDIT</option>
          </select>
        </div>
      </div>

      {/* Audit Trail Table */}
      <div style={{ overflowX: 'auto', borderRadius: 12, border: '1px solid #334155' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 12 }}>
          <thead>
            <tr style={{ background: '#1E293B', color: '#94A3B8', borderBottom: '1px solid #334155' }}>
              <th style={{ padding: '12px 16px', fontWeight: 700 }}>Log Reference</th>
              <th style={{ padding: '12px 16px', fontWeight: 700 }}>Action & Entity</th>
              <th style={{ padding: '12px 16px', fontWeight: 700 }}>Details & Context</th>
              <th style={{ padding: '12px 16px', fontWeight: 700 }}>User & IP Address</th>
              <th style={{ padding: '12px 16px', fontWeight: 700 }}>Severity</th>
              <th style={{ padding: '12px 16px', fontWeight: 700 }}>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: 32, textAlign: 'center', color: '#94A3B8' }}>
                  No audit log entries matching filters.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log, index) => (
                <tr
                  key={log.id || log.log_id || index}
                  style={{
                    borderBottom: '1px solid #1E293B',
                    background: index % 2 === 0 ? 'rgba(15, 23, 42, 0.4)' : 'rgba(30, 41, 59, 0.2)'
                  }}
                >
                  <td style={{ padding: '12px 16px', fontFamily: 'monospace', color: '#60A5FA', fontWeight: 700 }}>
                    {log.log_id}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ fontWeight: 700, color: '#FFFFFF' }}>{log.action_type}</div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>{log.entity_type} {log.entity_id ? `(${log.entity_id})` : ''}</div>
                  </td>
                  <td style={{ padding: '12px 16px', color: '#CBD5E1', maxWidth: 300, wordBreak: 'break-word' }}>
                    {log.details}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ fontWeight: 600, color: '#E2E8F0' }}>{log.user_email || log.user_id}</div>
                    <div style={{ fontSize: 10, color: '#64748B', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Globe size={10} />
                      {log.ip_address || '127.0.0.1'}
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    {getSeverityBadge(log.severity)}
                  </td>
                  <td style={{ padding: '12px 16px', color: '#94A3B8', fontSize: 11, whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={12} />
                      {new Date(log.created_at).toLocaleString()}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Record Manual Action Modal */}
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
              Record Security & Compliance Audit Log
            </h3>
            <form onSubmit={handleManualRecord} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Action Type</label>
                <select
                  value={newActionType}
                  onChange={e => setNewActionType(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#1E293B', border: '1px solid #334155', color: '#FFFFFF', fontSize: 12 }}
                >
                  <option value="SECURITY_AUDIT">SECURITY_AUDIT</option>
                  <option value="DOCUMENT_UPLOAD">DOCUMENT_UPLOAD</option>
                  <option value="PROFILE_UPDATE">PROFILE_UPDATE</option>
                  <option value="COMPLIANCE_VERIFICATION">COMPLIANCE_VERIFICATION</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Entity Type</label>
                <input
                  type="text"
                  value={newEntityType}
                  onChange={e => setNewEntityType(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#1E293B', border: '1px solid #334155', color: '#FFFFFF', fontSize: 12, boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Severity</label>
                <select
                  value={newSeverity}
                  onChange={e => setNewSeverity(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#1E293B', border: '1px solid #334155', color: '#FFFFFF', fontSize: 12 }}
                >
                  <option value="INFO">INFO</option>
                  <option value="SUCCESS">SUCCESS</option>
                  <option value="WARNING">WARNING</option>
                  <option value="CRITICAL">CRITICAL</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Audit Details</label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Conducted biometric security audit for trade document vault release."
                  value={newDetails}
                  onChange={e => setNewDetails(e.target.value)}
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
                  style={{ padding: '8px 16px', borderRadius: 8, background: '#2563EB', border: 'none', color: '#FFFFFF', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
                >
                  Submit Audit Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
