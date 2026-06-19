import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import Pagination from '../components/Pagination.jsx';
import Avatar from '../components/Avatar.jsx';

const SORTS = [
  { value: 'name', label: 'Name' },
  { value: 'department', label: 'Department' },
  { value: 'salary', label: 'Salary' },
  { value: 'join_date', label: 'Join Date' },
];

export default function Employees() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('name');
  const [order, setOrder] = useState('asc');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    api.listEmployees({ page, limit: 10, search, status, sort, order })
      .then(res => {
        setRows(res.data);
        setTotal(res.total);
        setTotalPages(res.totalPages);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [page, status, sort, order]);

  const onSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    load();
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete ${name}?`)) return;
    try {
      await api.deleteEmployee(id);
      load();
    } catch (e) {
      alert(e.message);
    }
  };

  const handleExport = async () => {
    try {
      await api.exportCsv();
    } catch (e) {
      alert(e.message);
    }
  };

  const toggleOrder = () => setOrder(order === 'asc' ? 'desc' : 'asc');

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Employees</h2>
          <p className="muted">{total} total</p>
        </div>
        <div className="actions">
          {user.role === 'admin' && (
            <>
              <button className="btn" onClick={handleExport}>Export CSV</button>
              <Link to="/employees/new" className="btn btn-primary">+ Add Employee</Link>
            </>
          )}
        </div>
      </div>

      <div className="toolbar">
        <form onSubmit={onSearchSubmit} className="search-form">
          <input
            placeholder="Search name, email, department…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className="btn" type="submit">Search</button>
          {search && (
            <button type="button" className="btn btn-ghost" onClick={() => { setSearch(''); setPage(1); setTimeout(load, 0); }}>
              Clear
            </button>
          )}
        </form>

        <div className="filters">
          <select value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="On Leave">On Leave</option>
          </select>

          <select value={sort} onChange={e => setSort(e.target.value)}>
            {SORTS.map(s => <option key={s.value} value={s.value}>Sort by {s.label}</option>)}
          </select>

          <button className="btn btn-ghost" onClick={toggleOrder} title="Toggle order">
            {order === 'asc' ? '↑ Asc' : '↓ Desc'}
          </button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Designation</th>
              <th className="num">Salary</th>
              <th>Status</th>
              <th>Join Date</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={8} className="muted center">Loading…</td></tr>
            )}
            {!loading && rows.length === 0 && (
              <tr><td colSpan={8} className="muted center">No employees found</td></tr>
            )}
            {!loading && rows.map(r => (
              <tr key={r.id}>
                <td>
                  <Link to={`/employees/${r.id}`} className="row-link name-cell">
                    <Avatar photo={r.photo} name={r.name} size={32} />
                    <span>{r.name}</span>
                  </Link>
                </td>
                <td>{r.email}</td>
                <td>{r.department || '—'}</td>
                <td>{r.designation || '—'}</td>
                <td className="num">₹{Number(r.salary).toLocaleString('en-IN')}</td>
                <td><StatusBadge status={r.status} /></td>
                <td>{r.join_date}</td>
                <td className="actions-col">
                  <button className="btn btn-sm" onClick={() => navigate(`/employees/${r.id}`)}>View</button>
                  {user.role === 'admin' && (
                    <>
                      <button className="btn btn-sm" onClick={() => navigate(`/employees/${r.id}/edit`)}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(r.id, r.name)}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
}

function StatusBadge({ status }) {
  const cls = status === 'Active' ? 'badge-green' : status === 'Inactive' ? 'badge-red' : 'badge-amber';
  return <span className={`badge ${cls}`}>{status}</span>;
}
