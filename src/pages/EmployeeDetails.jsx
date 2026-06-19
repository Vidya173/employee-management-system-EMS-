import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from '../components/Avatar.jsx';

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [emp, setEmp] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getEmployee(id).then(setEmp).catch(e => setError(e.message));
  }, [id]);

  if (error) return <div className="error">{error}</div>;
  if (!emp) return <div className="muted">Loading…</div>;

  const handleDelete = async () => {
    if (!confirm(`Delete ${emp.name}?`)) return;
    try {
      await api.deleteEmployee(id);
      navigate('/employees');
    } catch (e) {
      alert(e.message);
    }
  };

  const fields = [
    ['Email', emp.email],
    ['Phone', emp.phone || '—'],
    ['Department', emp.department || '—'],
    ['Designation', emp.designation || '—'],
    ['Salary', `₹${Number(emp.salary).toLocaleString('en-IN')}`],
    ['Status', emp.status],
    ['Join Date', emp.join_date],
    ['Address', emp.address || '—'],
  ];

  return (
    <div className="page">
      <div className="page-head">
        <div className="detail-title">
          <Avatar photo={emp.photo} name={emp.name} size={64} />
          <div>
            <h2>{emp.name}</h2>
            <p className="muted">{emp.designation || 'Employee'} · #{emp.id}</p>
          </div>
        </div>
        <div className="actions">
          <Link to="/employees" className="btn btn-ghost">← Back</Link>
          {user.role === 'admin' && (
            <>
              <Link to={`/employees/${emp.id}/edit`} className="btn">Edit</Link>
              <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
            </>
          )}
        </div>
      </div>

      <div className="panel detail-panel">
        {fields.map(([k, v]) => (
          <div key={k} className="detail-row">
            <div className="detail-key">{k}</div>
            <div className="detail-val">{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
