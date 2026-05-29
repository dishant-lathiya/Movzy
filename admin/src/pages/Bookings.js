import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../API";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingBooking, setEditingBooking] = useState(null);
  const [editData, setEditData] = useState({});

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await API.get("/api/admin/bookings");
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) {
      return;
    }

    try {
      const request = API.delete(`/api/admin/bookings/${id}`);
      await toast.promise(request, {
        loading: "Deleting booking...",
        success: "Booking deleted successfully",
        error: "Failed to delete booking",
      });
      fetchBookings();
    } catch (err) {
      console.error("Error deleting booking:", err);
    }
  };

  const handleEdit = (booking) => {
    setEditingBooking(booking._id);
    setEditData({
      fullName: booking.fullName || "",
      email: booking.email || "",
      movingFrom: booking.movingFrom || "",
      movingTo: booking.movingTo || "",
      date: booking.date ? booking.date.slice(0, 10) : "",
      selectedService: booking.selectedService || "",
      subtotal: booking.subtotal || 0,
      total: booking.total || 0,
    });
  };

  const handleChange = (e) => {
    setEditData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdate = async (id) => {
    try {
      const request = API.put(`/api/admin/bookings/${id}`, editData);
      await toast.promise(request, {
        loading: "Updating booking...",
        success: "Booking updated successfully",
        error: "Failed to update booking",
      });
      setEditingBooking(null);
      fetchBookings();
    } catch (err) {
      console.error("Error updating booking:", err);
    }
  };

  return (
    <section className="panel-card">
      <div className="panel-head">
        <h2>All Bookings</h2>
        <p>Manage service bookings and keep travel details up to date.</p>
      </div>

      <div className="table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>From</th>
              <th>To</th>
              <th>Date</th>
              <th>Service</th>
              <th>Subtotal</th>
              <th>Total</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="9" className="empty-cell">
                  Loading bookings...
                </td>
              </tr>
            ) : bookings.length === 0 ? (
              <tr>
                <td colSpan="9" className="empty-cell">
                  No bookings found.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>
                    {editingBooking === booking._id ? (
                      <input
                        type="text"
                        name="fullName"
                        value={editData.fullName}
                        onChange={handleChange}
                        className="cell-input"
                      />
                    ) : (
                      booking.fullName
                    )}
                  </td>
                  <td>
                    {editingBooking === booking._id ? (
                      <input
                        type="email"
                        name="email"
                        value={editData.email}
                        onChange={handleChange}
                        className="cell-input"
                      />
                    ) : (
                      booking.email
                    )}
                  </td>
                  <td>
                    {editingBooking === booking._id ? (
                      <input
                        type="text"
                        name="movingFrom"
                        value={editData.movingFrom}
                        onChange={handleChange}
                        className="cell-input"
                      />
                    ) : (
                      booking.movingFrom
                    )}
                  </td>
                  <td>
                    {editingBooking === booking._id ? (
                      <input
                        type="text"
                        name="movingTo"
                        value={editData.movingTo}
                        onChange={handleChange}
                        className="cell-input"
                      />
                    ) : (
                      booking.movingTo
                    )}
                  </td>
                  <td>
                    {editingBooking === booking._id ? (
                      <input
                        type="date"
                        name="date"
                        value={editData.date}
                        onChange={handleChange}
                        className="cell-input"
                      />
                    ) : booking.date ? (
                      new Date(booking.date).toLocaleDateString()
                    ) : (
                      "N/A"
                    )}
                  </td>
                  <td>
                    {editingBooking === booking._id ? (
                      <input
                        type="text"
                        name="selectedService"
                        value={editData.selectedService}
                        onChange={handleChange}
                        className="cell-input"
                      />
                    ) : (
                      booking.selectedService || "N/A"
                    )}
                  </td>
                  <td>
                    {editingBooking === booking._id ? (
                      <input
                        type="number"
                        name="subtotal"
                        value={editData.subtotal}
                        onChange={handleChange}
                        className="cell-input"
                      />
                    ) : (
                      `Rs ${booking.subtotal}`
                    )}
                  </td>
                  <td>
                    {editingBooking === booking._id ? (
                      <input
                        type="number"
                        name="total"
                        value={editData.total}
                        onChange={handleChange}
                        className="cell-input"
                      />
                    ) : (
                      <strong>{`Rs ${booking.total}`}</strong>
                    )}
                  </td>
                  <td>
                    <div className="action-group">
                      {editingBooking === booking._id ? (
                        <>
                          <button
                            type="button"
                            className="action-btn save"
                            onClick={() => handleUpdate(booking._id)}
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            className="action-btn ghost"
                            onClick={() => setEditingBooking(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="action-btn edit"
                            onClick={() => handleEdit(booking)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="action-btn danger"
                            onClick={() => handleDelete(booking._id)}
                          >
                            Delete
                          </button>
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

export default Bookings;
