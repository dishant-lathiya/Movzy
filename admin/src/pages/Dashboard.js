import React, { useEffect, useState } from "react";
import API from "../API";
import toast from "react-hot-toast";
import {
  FaUsers,
  FaClipboardList,
  FaEnvelopeOpenText,
  FaChartLine,
  FaBolt,
} from "react-icons/fa";
import "./Dashboard.css";

function Dashboard() {
  const [counts, setCounts] = useState({ users: 0, bookings: 0, contacts: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        setLoading(true);
        const res = await API.get("/dashboardroutes/counts");
        setCounts(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load dashboard insights");
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  const totalRecords = counts.users + counts.bookings + counts.contacts;
  const bookingRate = counts.users
    ? Math.min(100, Math.round((counts.bookings / counts.users) * 100))
    : 0;
  const contactRate = counts.users
    ? Math.min(100, Math.round((counts.contacts / counts.users) * 100))
    : 0;
  const pipelineScore = Math.min(100, Math.round((bookingRate + contactRate) / 2));

  const statCards = [
    {
      title: "Users",
      value: counts.users,
      subtitle: "Registered members",
      icon: <FaUsers />,
      theme: "blue",
    },
    {
      title: "Bookings",
      value: counts.bookings,
      subtitle: "Confirmed requests",
      icon: <FaClipboardList />,
      theme: "teal",
    },
    {
      title: "Contacts",
      value: counts.contacts,
      subtitle: "Support queries",
      icon: <FaEnvelopeOpenText />,
      theme: "amber",
    },
  ];

  return (
    <div className="dash-container">
      <section className="dash-hero">
        <div className="dash-hero-content">
          <span className="dash-hero-tag">
            <FaBolt /> Live Admin Insights
          </span>
          <h2>Track platform growth in one clear view</h2>
          <p>
            Manage user traffic, booking performance, and support load from a
            single dashboard.
          </p>
        </div>
        <div className="dash-hero-stats">
          <div className="hero-stat">
            <span>Total Records</span>
            <h3>{totalRecords}</h3>
          </div>
          <div className="hero-stat">
            <span>Pipeline Score</span>
            <h3>{pipelineScore}%</h3>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="dash-loading">Loading dashboard metrics...</div>
      ) : (
        <>
          <section className="dash-cards">
            {statCards.map((card) => (
              <article key={card.title} className={`dash-card ${card.theme}`}>
                <div className="dash-card-head">
                  <span className="dash-icon">{card.icon}</span>
                  <FaChartLine className="dash-trend" />
                </div>
                <p>{card.title}</p>
                <h3>{card.value}</h3>
                <small>{card.subtitle}</small>
              </article>
            ))}
          </section>

          <section className="dash-grid">
            <article className="dash-panel">
              <h4>Conversion Funnel</h4>
              <div className="funnel-item">
                <div className="funnel-top">
                  <span>Users to Bookings</span>
                  <strong>{bookingRate}%</strong>
                </div>
                <div className="funnel-track">
                  <span style={{ width: `${bookingRate}%` }} />
                </div>
              </div>

              <div className="funnel-item">
                <div className="funnel-top">
                  <span>Users to Contacts</span>
                  <strong>{contactRate}%</strong>
                </div>
                <div className="funnel-track">
                  <span style={{ width: `${contactRate}%` }} />
                </div>
              </div>
            </article>

            <article className="dash-panel">
              <h4>Quick Insights</h4>
              <ul className="insight-list">
                <li>
                  Active users are driving <b>{counts.bookings}</b> booking
                  requests.
                </li>
                <li>
                  Support workload currently has <b>{counts.contacts}</b>{" "}
                  messages.
                </li>
                <li>
                  Overall dataset contains <b>{totalRecords}</b> tracked records.
                </li>
              </ul>
            </article>
          </section>
        </>
      )}
    </div>
  );
}

export default Dashboard;
