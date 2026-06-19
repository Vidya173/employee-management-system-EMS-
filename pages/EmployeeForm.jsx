import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { api } from '../api.js';
import Avatar from '../components/Avatar.jsx';
import { fileToCompressedDataURL } from '../utils/image.js';

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  department: '',
  designation: '',
  salary: '',
  status: 'Active',
  join_date: new Date().toISOString().slice(0, 10),
  address: '',
  photo: null,
};

export default function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    if (!isEdit) return;
    api.getEmployee(id).then(setForm).catch(e => setError(e.message));
  }, [id]);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    try {
      const dataUrl = await fileToCompressedDataURL(file);
      setForm((f) => ({ ...f, photo: dataUrl }));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isEdit) await api.updateEmployee(id, form);
      else await api.createEmployee(form);
      navigate('/employees');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-head">
        <h2>{isEdit ? 'Edit Employee' : 'Add Employee'}</h2>
        <Link to="/employees" className="btn btn-ghost">← Back</Link>
      </div>

      <form className="form-grid panel" onSubmit={handleSubmit}>
        <div className="field field-full photo-field">
          <Avatar photo={form.photo} name={form.name} size={88} />
          <div className="photo-actions">
            <label>Profile Photo</label>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden-file"
              onChange={handlePhoto}
            />
            <div className="photo-buttons">
              <button type="button" className="btn btn-sm" onClick={() => fileRef.current?.click()}>
                {form.photo ? 'Change photo' : 'Upload photo'}
              </button>
              {form.photo && (
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => setForm((f) => ({ ...f, photo: null }))}
                >
                  Remove
                </button>
              )}
            </div>
            <span className="muted photo-hint">JPG or PNG, automatically resized.</span>
          </div>
        </div>

        <div className="field">
          <label>Name *</label>
          <input value={form.name} onChange={update('name')} required />
        </div>

        <div className="field">
          <label>Email *</label>
          <input type="email" value={form.email} onChange={update('email')} required />
        </div>

        <div className="field">
          <label>Phone</label>
          <input value={form.phone || ''} onChange={update('phone')} />
        </div>

        <div className="field">
          <label>Department</label>
          <input value={form.department || ''} onChange={update('department')} list="dept-list" />
          <datalist id="dept-list">
            <option>Engineering</option>
            <option>HR</option>
            <option>Finance</option>
            <option>Marketing</option>
            <option>Sales</option>
            <option>Operations</option>
          </datalist>
        </div>

        <div className="field">
          <label>Designation</label>
          <input value={form.designation || ''} onChange={update('designation')} />
        </div>

        <div className="field">
          <label>Salary (₹)</label>
          <input type="number" min="0" value={form.salary || ''} onChange={update('salary')} />
        </div>

        <div className="field">
          <label>Status</label>
          <select value={form.status} onChange={update('status')}>
            <option>Active</option>
            <option>Inactive</option>
            <option>On Leave</option>
          </select>
        </div>

        <div className="field">
          <label>Join Date *</label>
          <input type="date" value={form.join_date} onChange={update('join_date')} required />
        </div>

        <div className="field field-full">
          <label>Address</label>
          <textarea rows="3" value={form.address || ''} onChange={update('address')} />
        </div>

        {error && <div className="error field-full">{error}</div>}

        <div className="field-full form-actions">
          <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving…' : isEdit ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
}
