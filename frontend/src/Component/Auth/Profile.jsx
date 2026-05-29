import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaUser, FaEnvelope, FaPhone, FaLock, FaEdit,
  FaSave, FaTimes, FaTrash, FaArrowLeft, FaShieldAlt
} from "react-icons/fa";

const API = "http://localhost:5000/api/auth";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", newPassword: "" });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  // Load user from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) { navigate("/"); return; }
    const parsed = JSON.parse(stored);
    setUser(parsed);
    fetchProfile(parsed.userId);
  }, [navigate]);

  const fetchProfile = async (id) => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/profile/${id}`);
      const u = res.data;
      setForm({ fullName: u.fullName, email: u.email, phone: u.phone, newPassword: "" });
    } catch {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    const errs = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    if (!form.fullName.trim() || form.fullName.trim().length < 2)
      errs.fullName = "Full name must be at least 2 characters";
    if (!emailRegex.test(form.email)) errs.email = "Enter a valid email address";
    if (!phoneRegex.test(form.phone)) errs.phone = "Enter a valid 10-digit phone number";
    if (form.newPassword && form.newPassword.length < 6)
      errs.newPassword = "Password must be at least 6 characters";
    return errs;
  };

  const handleSave = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSaving(true);
    try {
      const res = await axios.put(`${API}/profile/${user.userId}`, form);
      toast.success("Profile updated successfully!");

      // Update localStorage with new name
      const updated = { ...user, fullName: res.data.user.fullName, email: res.data.user.email };
      localStorage.setItem("user", JSON.stringify(updated));
      setUser(updated);
      setEditing(false);
      setErrors({});

      // If credentials changed (email or password), force re-login
      if (res.data.credentialsChanged) {
        toast("Your credentials changed. Please log in again.", { icon: "🔐", duration: 3500 });
        setTimeout(() => {
          localStorage.removeItem("user");
          navigate("/");
          window.location.reload();
        }, 3000);
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update profile";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you absolutely sure you want to delete your account? This cannot be undone."))
      return;
    if (!window.confirm("Final confirmation: All your data will be permanently erased. Continue?"))
      return;

    try {
      await axios.delete(`${API}/profile/${user.userId}`);
      toast.success("Account deleted. Goodbye!");
      localStorage.removeItem("user");
      setTimeout(() => { navigate("/"); window.location.reload(); }, 1500);
    } catch {
      toast.error("Failed to delete account");
    }
  };

  const handleCancel = () => {
    setEditing(false);
    setErrors({});
    // Reset form to current user values
    if (user) fetchProfile(user.userId);
  };

  if (loading) {
    return (
      <div style={styles.loadingWrap}>
        <div style={styles.spinner}></div>
        <p style={{ color: "#64748b", marginTop: "16px" }}>Loading your profile...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* Back button */}
      <button style={styles.backBtn} onClick={() => navigate(-1)}>
        <FaArrowLeft style={{ marginRight: "8px" }} /> Back
      </button>

      <div style={styles.card}>
        {/* Header */}
        <div style={styles.cardHeader}>
          <div style={styles.avatarRing}>
            <div style={styles.avatar}>
              <FaUser size={40} color="#fff" />
            </div>
          </div>
          <h2 style={styles.userName}>{form.fullName || "Your Name"}</h2>
          <p style={styles.userEmail}>{form.email}</p>
          <div style={styles.badge}>
            <FaShieldAlt style={{ marginRight: "6px" }} /> Verified Member
          </div>
        </div>

        {/* Body */}
        <div style={styles.cardBody}>
          {/* Full Name */}
          <FieldRow
            label="Full Name" icon={<FaUser />}
            value={form.fullName} editing={editing}
            name="fullName" error={errors.fullName}
            onChange={(e) => { setForm({ ...form, fullName: e.target.value }); setErrors({ ...errors, fullName: "" }); }}
          />

          {/* Email */}
          <FieldRow
            label="Email Address" icon={<FaEnvelope />}
            value={form.email} editing={editing}
            name="email" type="email" error={errors.email}
            onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: "" }); }}
          />

          {/* Phone */}
          <FieldRow
            label="Phone Number" icon={<FaPhone />}
            value={form.phone} editing={editing}
            name="phone" type="tel" error={errors.phone}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
              setForm({ ...form, phone: digits });
              setErrors({ ...errors, phone: "" });
            }}
          />

          {/* Password (only in edit mode) */}
          {editing && (
            <div style={styles.field}>
              <label style={styles.label}><FaLock style={styles.icon} /> New Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Leave blank to keep current password"
                  value={form.newPassword}
                  onChange={(e) => { setForm({ ...form, newPassword: e.target.value }); setErrors({ ...errors, newPassword: "" }); }}
                  style={{ ...styles.input, paddingRight: "44px" }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
              {errors.newPassword && <p style={styles.errText}>{errors.newPassword}</p>}
              <p style={styles.hint}>Filling this will log you out to apply the new password.</p>
            </div>
          )}

          {/* Action Buttons */}
          <div style={styles.actions}>
            {!editing ? (
              <button style={styles.editBtn} onClick={() => setEditing(true)}>
                <FaEdit style={{ marginRight: "8px" }} /> Edit Profile
              </button>
            ) : (
              <>
                <button style={styles.saveBtn} onClick={handleSave} disabled={saving}>
                  <FaSave style={{ marginRight: "8px" }} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button style={styles.cancelBtn} onClick={handleCancel}>
                  <FaTimes style={{ marginRight: "8px" }} /> Cancel
                </button>
              </>
            )}
          </div>

          {/* Danger Zone */}
          <div style={styles.dangerZone}>
            <div style={styles.dangerHeader}>⚠️ Danger Zone</div>
            <p style={styles.dangerDesc}>
              Permanently deletes your account and all associated data. This action is irreversible.
            </p>
            <button style={styles.deleteBtn} onClick={handleDeleteAccount}>
              <FaTrash style={{ marginRight: "8px" }} /> Delete My Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldRow({ label, icon, value, editing, name, type = "text", error, onChange }) {
  return (
    <div style={styles.field}>
      <label style={styles.label}>{icon && <span style={styles.icon}>{icon}</span>} {label}</label>
      {editing ? (
        <>
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            style={{ ...styles.input, ...(error ? styles.inputErr : {}) }}
          />
          {error && <p style={styles.errText}>{error}</p>}
        </>
      ) : (
        <p style={styles.readValue}>{value || "—"}</p>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px 16px 60px",
  },
  loadingWrap: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)",
  },
  spinner: {
    width: "48px",
    height: "48px",
    border: "5px solid rgba(255,255,255,0.2)",
    borderTop: "5px solid #f59e0b",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
  backBtn: {
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "10px",
    padding: "8px 20px",
    cursor: "pointer",
    fontSize: "14px",
    marginBottom: "28px",
    backdropFilter: "blur(8px)",
    alignSelf: "flex-start",
    maxWidth: "600px",
    width: "100%",
  },
  card: {
    width: "100%",
    maxWidth: "600px",
    background: "#fff",
    borderRadius: "24px",
    boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
    overflow: "hidden",
  },
  cardHeader: {
    background: "linear-gradient(135deg, #1e3a5f 0%, #1e40af 100%)",
    padding: "40px 24px 32px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
  },
  avatarRing: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #f59e0b, #ef4444)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "4px",
    marginBottom: "6px",
  },
  avatar: {
    width: "92px",
    height: "92px",
    background: "#1e3a5f",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  userName: { color: "#fff", margin: 0, fontSize: "24px", fontWeight: "700" },
  userEmail: { color: "rgba(255,255,255,0.75)", margin: 0, fontSize: "14px" },
  badge: {
    display: "flex",
    alignItems: "center",
    background: "rgba(245,158,11,0.2)",
    color: "#f59e0b",
    borderRadius: "20px",
    padding: "4px 14px",
    fontSize: "13px",
    fontWeight: "600",
    border: "1px solid rgba(245,158,11,0.4)",
    marginTop: "4px",
  },
  cardBody: { padding: "32px 28px" },
  field: { marginBottom: "22px" },
  label: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "13px",
    fontWeight: "600",
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginBottom: "8px",
  },
  icon: { color: "#1e40af", fontSize: "14px" },
  readValue: {
    fontSize: "16px",
    fontWeight: "500",
    color: "#1e293b",
    padding: "10px 0",
    borderBottom: "1px solid #f1f5f9",
    margin: 0,
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "15px",
    color: "#1e293b",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  inputErr: { borderColor: "#ef4444" },
  errText: { color: "#ef4444", fontSize: "13px", marginTop: "4px", margin: 0 },
  hint: { color: "#94a3b8", fontSize: "12px", marginTop: "6px", margin: 0 },
  eyeBtn: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "18px",
  },
  actions: { display: "flex", gap: "12px", marginTop: "28px", flexWrap: "wrap" },
  editBtn: {
    display: "flex", alignItems: "center",
    background: "linear-gradient(135deg, #1e3a5f, #1e40af)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "12px 28px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(30,58,95,0.3)",
  },
  saveBtn: {
    display: "flex", alignItems: "center",
    background: "linear-gradient(135deg, #059669, #10b981)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "12px 28px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(16,185,129,0.3)",
  },
  cancelBtn: {
    display: "flex", alignItems: "center",
    background: "#f1f5f9",
    color: "#64748b",
    border: "2px solid #e2e8f0",
    borderRadius: "12px",
    padding: "12px 22px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
  dangerZone: {
    marginTop: "36px",
    border: "1px solid #fecaca",
    borderRadius: "14px",
    padding: "20px",
    background: "#fff5f5",
  },
  dangerHeader: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#dc2626",
    marginBottom: "8px",
  },
  dangerDesc: { color: "#64748b", fontSize: "14px", marginBottom: "16px", margin: "0 0 16px" },
  deleteBtn: {
    display: "flex", alignItems: "center",
    background: "linear-gradient(135deg, #dc2626, #b91c1c)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "10px 22px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(220,38,38,0.3)",
  },
};
