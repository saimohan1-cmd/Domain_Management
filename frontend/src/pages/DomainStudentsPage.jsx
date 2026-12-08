import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client.js';

export default function DomainStudentsPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.domainStudents(id)
      .then(setData)
      .catch((err) => setError(err.message))      // 404 unknown domain, 403, network ...
      .finally(() => setLoading(false));
  }, [id]);

  const students = useMemo(() => {
    if (!data) return [];
    const term = filter.trim().toLowerCase();
    if (!term) return data.students;
    return data.students.filter((s) =>
      `${s.rollNumber} ${s.firstName} ${s.lastName} ${s.email}`.toLowerCase().includes(term));
  }, [data, filter]);

  return (
    <div className="card">
      <Link to="/domains">&larr; Back to domains</Link>
      {loading && <p className="muted">Loading&hellip;</p>}
      {error && <div className="alert alert-error">{error}</div>}

      {data && (
        <>
          <div className="toolbar">
            <div>
              <h1>{data.domain.program} ({data.domain.batch}) &ndash; Students</h1>
              <p className="muted">
                {data.domain.enrolled} enrolled of {data.domain.capacity} seats &middot; {data.domain.seatsAvailable} available
              </p>
              <p className="muted">Qualification required: {data.domain.qualification}</p>
            </div>
            <input
              className="search"
              placeholder="Filter by name, roll no, email…"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>

          {data.students.length === 0 ? (
            <p className="muted">No students are enrolled in this domain yet.</p>
          ) : students.length === 0 ? (
            <p className="muted">No students match your filter.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Roll no.</th><th>Name</th><th>Email</th>
                    <th className="num">CGPA</th><th className="num">Total credits</th>
                    <th className="num">Graduation year</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.id}>
                      <td>{s.rollNumber}</td>
                      <td>{s.firstName} {s.lastName}</td>
                      <td>{s.email}</td>
                      <td className="num">{s.cgpa ?? '—'}</td>
                      <td className="num">{s.totalCredits}</td>
                      <td className="num">{s.graduationYear}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
