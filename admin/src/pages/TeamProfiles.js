import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../API";

function TeamProfiles() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editMemberId, setEditMemberId] = useState(null);
  
  // For editing
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    image: "",
    delay: 0.2,
  });

  // For adding
  const [newMember, setNewMember] = useState({
    name: "",
    role: "",
    image: "",
    delay: 0.2,
  });

  const fetchTeam = async () => {
    try {
      setLoading(true);
      const res = await API.get("/api/teams");
      setTeam(res.data);
    } catch (err) {
      console.error("Error fetching team:", err);
      toast.error("Failed to load team");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this team member?")) {
      return;
    }
    try {
      const request = API.delete(`/api/teams/${id}`);
      await toast.promise(request, {
        loading: "Deleting member...",
        success: "Member deleted successfully",
        error: "Failed to delete member",
      });
      fetchTeam();
    } catch (err) {
      console.error("Error deleting member:", err);
    }
  };

  const handleEdit = (member) => {
    setEditMemberId(member._id);
    setFormData({
      name: member.name || "",
      role: member.role || "",
      image: member.image || "",
      delay: member.delay || 0.2,
    });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNewChange = (e) => {
    setNewMember((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async (id) => {
    if (!formData.name.trim() || !formData.role.trim() || !formData.image.trim()) {
      toast.error("Name, role, and image are required");
      return;
    }
    try {
      const request = API.put(`/api/teams/${id}`, formData);
      await toast.promise(request, {
        loading: "Updating member...",
        success: "Member updated successfully",
        error: "Failed to update member",
      });
      setEditMemberId(null);
      fetchTeam();
    } catch (err) {
      console.error("Error updating member:", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newMember.name.trim() || !newMember.role.trim() || !newMember.image.trim()) {
      toast.error("Please fill in all details");
      return;
    }
    try {
      const request = API.post(`/api/teams`, newMember);
      await toast.promise(request, {
        loading: "Adding member...",
        success: "Member added successfully",
        error: "Failed to add member",
      });
      setNewMember({ name: "", role: "", image: "", delay: 0.2 });
      fetchTeam();
    } catch (err) {
      console.error("Error adding member:", err);
    }
  };

  return (
    <section className="panel-card">
      <div className="panel-head">
        <h2>Team Members</h2>
        <p>Manage the team members displayed in the Our Story page.</p>
      </div>

      <div style={{ padding: "20px", borderBottom: "1px solid #e2e8f0" }}>
        <h3 style={{ marginBottom: "15px", color: "#1e293b", fontSize: "16px", fontWeight: "600" }}>Add New Member</h3>
        <form onSubmit={handleAdd} style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
          <input type="text" name="name" placeholder="Name" value={newMember.name} onChange={handleNewChange} className="cell-input" style={{ width: "200px" }} />
          <input type="text" name="role" placeholder="Role (e.g. CEO)" value={newMember.role} onChange={handleNewChange} className="cell-input" style={{ width: "200px" }} />
          <input type="text" name="image" placeholder="Image URL (e.g. /founder.png)" value={newMember.image} onChange={handleNewChange} className="cell-input" style={{ width: "250px" }} />
          <input type="number" step="0.1" name="delay" placeholder="Animation Delay" value={newMember.delay} onChange={handleNewChange} className="cell-input" style={{ width: "150px" }} />
          <button type="submit" className="action-btn save">Add Member</button>
        </form>
      </div>

      <div className="table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Role</th>
              <th>Delay</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="empty-cell">Loading team members...</td>
              </tr>
            ) : team.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-cell">No team members found.</td>
              </tr>
            ) : (
              team.map((member) => (
                <tr key={member._id}>
                  <td>
                    {editMemberId === member._id ? (
                      <input type="text" name="image" value={formData.image} onChange={handleChange} className="cell-input" />
                    ) : (
                      <img src={member.image} alt={member.name} style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }} />
                    )}
                  </td>
                  <td>
                    {editMemberId === member._id ? (
                      <input type="text" name="name" value={formData.name} onChange={handleChange} className="cell-input" />
                    ) : (
                      member.name
                    )}
                  </td>
                  <td>
                    {editMemberId === member._id ? (
                      <input type="text" name="role" value={formData.role} onChange={handleChange} className="cell-input" />
                    ) : (
                      member.role
                    )}
                  </td>
                  <td>
                    {editMemberId === member._id ? (
                      <input type="number" step="0.1" name="delay" value={formData.delay} onChange={handleChange} className="cell-input" />
                    ) : (
                      member.delay
                    )}
                  </td>
                  <td>
                    <div className="action-group">
                      {editMemberId === member._id ? (
                        <>
                          <button type="button" className="action-btn save" onClick={() => handleSave(member._id)}>Save</button>
                          <button type="button" className="action-btn ghost" onClick={() => setEditMemberId(null)}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <button type="button" className="action-btn edit" onClick={() => handleEdit(member)}>Edit</button>
                          <button type="button" className="action-btn danger" onClick={() => handleDelete(member._id)}>Delete</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default TeamProfiles;
