import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import { Trash2, Edit, Plus, Users, User, Hash, BookOpen, Loader2 } from 'lucide-react';
import './App.css';

const API_URL = 'http://localhost:5008/employees';

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    course: '',
    roll_no: ''
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setEmployees(response.data);
    } catch (error) {
      toast.error('Failed to fetch employees');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEdit = (emp) => {
    setFormData({
      name: emp.name,
      course: emp.course,
      roll_no: emp.roll_no
    });
    setEditingId(emp.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      toast.success('Employee deleted successfully!');
      fetchEmployees();
    } catch (error) {
      toast.error('Failed to delete employee');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
        toast.success('Employee updated successfully!');
      } else {
        await axios.post(API_URL, formData);
        toast.success('Employee added successfully!');
      }

      setFormData({ name: '', course: '', roll_no: '' });
      setEditingId(null);
      setShowModal(false);
      fetchEmployees();
    } catch (error) {
      const msg = error.response?.data?.message || 'Something went wrong';
      toast.error(msg);
    }
  };

  return (
    <div className="app-container">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <Users size={28} className="logo-icon" />
            <h1>Employee Manager</h1>
          </div>
          <button
            className="btn-primary"
            onClick={() => {
              setFormData({ name: '', course: '', roll_no: '' });
              setEditingId(null);
              setShowModal(true);
            }}
          >
            <Plus size={20} />
            Add Employee
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {loading ? (
          <div className="loading-state">
            <Loader2 className="spinner" size={48} />
            <p>Loading employees...</p>
          </div>
        ) : employees.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon-wrapper">
              <Users size={64} className="empty-icon" />
            </div>
            <h2>No Employees Found</h2>
            <p>Get started by adding your first employee to the system.</p>
            <button
              className="btn-primary mt-4"
              onClick={() => setShowModal(true)}
            >
              Add Your First Employee
            </button>
          </div>
        ) : (
          <div className="table-container">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Course</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>
                      <span className="badge">{emp.roll_no}</span>
                    </td>
                    <td className="font-medium">{emp.name}</td>
                    <td>{emp.course}</td>
                    <td>
                      <div className="actions">
                        <button
                          onClick={() => handleEdit(emp)}
                          className="btn-icon btn-edit"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(emp.id)}
                          className="btn-icon btn-delete"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>{editingId ? 'Edit Employee' : 'Add New Employee'}</h2>
              <button
                className="btn-close"
                onClick={() => setShowModal(false)}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="form">
              <div className="form-group">
                <label>Name</label>
                <div className="input-with-icon">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Course</label>
                <div className="input-with-icon">
                  <BookOpen size={18} className="input-icon" />
                  <input
                    type="text"
                    name="course"
                    placeholder="e.g. Computer Science"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Roll Number</label>
                <div className="input-with-icon">
                  <Hash size={18} className="input-icon" />
                  <input
                    type="text"
                    name="roll_no"
                    placeholder="e.g. CS-001"
                    value={formData.roll_no}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingId ? 'Save Changes' : 'Add Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
