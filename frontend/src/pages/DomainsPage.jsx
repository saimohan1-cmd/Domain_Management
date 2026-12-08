import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import DomainForm from '../components/DomainForm.jsx';

export default function DomainsPage() {
  const { isAdmin } = useAuth();
  const [domains, setDomains] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [formState, setFormState] = useState(null);   // null | { domain: null | Domain }

  const load = useCallback(async (term) => {
    setLoading(true);
    setError('');
    try {
      setDomains(await api.listDomains(term));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search; also performs the initial load.
  useEffect(() => {
    const t = setTimeout(() => load(search), 300);
    return () => clearTimeout(t);
  }, [search, load]);

  const save = async (payload) => {
    const existing = formState.domain;
    if (existing) await api.updateDomain(existing.id, payload);
    else await api.createDomain(payload);
    setFormState(null);
    setMessage(existing ? 'Domain updated successfully.' : 'Domain added successfully.');
    load(search);
  };

  const remove = async (domain) => {
    if (!window.confirm(`Delete domain "${domain.program} (${domain.batch})"? This cannot be undone.`)) return;
    setMessage('');
    setError('');
    try {
      await api.deleteDomain(domain.id);
      setMessage(`Domain "${domain.program} (${domain.batch})" deleted.`);
      load(search);
    } catch (err) {
      setError(err.message);       // e.g. 409 when students still belong to the domain
    }
  };

  return (
    <div className="card">
      <div className="toolbar">
        <h1>Student Domains</h1>
        <div className="toolbar-actions">
          <input
            className="search"
            placeholder="Search by program…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {isAdmin && (
            <button className="btn btn-primary" onClick={() => { setMessage(''); setFormState({ domain: null }); }}>
              + Add domain
            </button>
          )}
        </div>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <p className="muted">Loading&hellip;</p>
      ) : domains.length === 0 ? (
        <p className="muted">{search ? 'No domains match your search.' : 'No domains have been added yet.'}</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Program</th>
                <th className="num">Batch</th>
                <th className="num">Capacity</th>
                <th className="num">Enrolled</th>
                <th className="num">Seats left</th>
                <th>Qualification required</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {domains.map((d) => (
                <tr key={d.id}>
                  <td><strong>{d.program}</strong></td>
                  <td className="num">{d.batch}</td>
                  <td className="num">{d.capacity}</td>
                  <td className="num">{d.enrolled}</td>
                  <td className="num">{d.seatsAvailable}</td>
                  <td>{d.qualification}</td>
                  {isAdmin && (
                    <td className="actions">
                      <Link className="btn btn-small" to={`/domains/${d.id}/students`}>View students</Link>
                      <button className="btn btn-small" onClick={() => { setMessage(''); setFormState({ domain: d }); }}>Edit</button>
                      <button className="btn btn-small btn-danger" onClick={() => remove(d)}>Delete</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!isAdmin && <p className="muted note">You have read-only access. Only administrators can add, edit or delete domains.</p>}

      {formState && (
        <DomainForm initial={formState.domain} onSubmit={save} onCancel={() => setFormState(null)} />
      )}
    </div>
  );
}
