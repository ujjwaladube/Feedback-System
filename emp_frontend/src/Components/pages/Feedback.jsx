import React, { useState } from "react";
import axios from "axios";
import css from "../CSS/style.css";

function Feedback() {
  const token = localStorage.getItem("token");

  const [rating, setRating] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const submitFeedback = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please login again");
      return;
    }

    if (!rating || !message.trim()) {
      alert("Please provide rating and feedback");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:8082/api/feedback",
        {
          rating: Number(rating),   
          message: message.trim()
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      alert("Thank you for your feedback!");
      setRating("");
      setMessage("");
    } catch (err) {
      console.error("FEEDBACK ERROR →", err.response || err);
      alert("Failed to submit feedback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Feedback</h2>

      <form onSubmit={submitFeedback} className="form">
        <label>Rating</label>
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        >
          <option value="">Select Rating</option>
          <option value="1">⭐ Very Poor</option>
          <option value="2">⭐⭐ Poor</option>
          <option value="3">⭐⭐⭐ Average</option>
          <option value="4">⭐⭐⭐⭐ Good</option>
          <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
        </select>

        <label>Your Feedback</label>
        <textarea
          placeholder="Write your feedback here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
}

export default Feedback;
