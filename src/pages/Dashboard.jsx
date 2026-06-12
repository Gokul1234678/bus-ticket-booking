import { useEffect, useState } from "react";

function Dashboard() {
  // State to hold all reservations
  const [reservations, setReservations] = useState([]);

  // States for editing reservations
  const [isEditing, setIsEditing] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);

  
  useEffect(() => {
    // Load reservations from localStorage on component mount
    const storedReservations =
      JSON.parse(localStorage.getItem("reservations")) || [];

    setReservations(storedReservations);
  }, []);


  const handleDelete = (seatNumber) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this reservation?"
    );

    if (!confirmDelete) return;

    // This block filters out the reservation with the specified seat number from the reservations array, updates localStorage with the new list of reservations, and then updates the state to reflect the change in the UI.
    const updatedReservations = reservations.filter(
      // The filter method creates a new array that includes all reservations except the one with the matching seat number. The condition checks if the seatNumber of each reservation is not equal to the seatNumber passed to the handleDelete function.
      (reservation) => reservation.seatNumber !== seatNumber
    );

    localStorage.setItem(
      "reservations",
      JSON.stringify(updatedReservations)
    );

    setReservations(updatedReservations);
  };

  const handleEdit = (reservation) => {
    // This block sets the reservation to be edited in the state and toggles the editing mode. When the "Edit" button is clicked for a specific reservation, this function is called with that reservation's data. It updates the editingReservation state with the selected reservation's details and sets isEditing to true, which will trigger the display of the edit modal.
    setEditingReservation(reservation);
    setIsEditing(true);
  };

  const handleSave = () => {

    // This block updates the reservation in localStorage and the state with the edited details. When the "Save Changes" button is clicked in the edit modal, this function is called. It creates a new array of reservations where the edited reservation is replaced with the updated details from editingReservation. Then it saves this updated list back to localStorage and updates the state to reflect the changes in the UI. Finally, it exits the editing mode by setting isEditing to false and clearing editingReservation.
    const updatedReservations = reservations.map((reservation) =>
      reservation.seatNumber === editingReservation.seatNumber
        ? editingReservation
        : reservation
    );

    localStorage.setItem(
      "reservations",
      JSON.stringify(updatedReservations)
    );

    setReservations(updatedReservations);

    setIsEditing(false);
    setEditingReservation(null);
  };

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <p>Manage passenger reservations.</p>

      <div className="stats">
        <div className="stat-card">
          <h3>Booked Seats</h3>

          <p>{reservations.length} / 40</p>
        </div>

        <div className="stat-card">
          <h3>Available Seats</h3>

          <p>{40 - reservations.length} / 40</p>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>

              <th>Email</th>

              <th>Seat Number</th>

              <th>Booking Date</th>

              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {reservations.map((reservation, index) => (
              <tr key={index}>
                <td>
                  {reservation.firstName}{" "}
                  {reservation.lastName}
                </td>

                <td>{reservation.email}</td>

                <td>{reservation.seatNumber}</td>

                <td>{reservation.bookingDate}</td>

                <td>
                  <button
                    onClick={() => handleEdit(reservation)}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(reservation.seatNumber)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

{/* Edit Reservation Modal only show when editing */}
      {
        isEditing && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>Edit Reservation</h2>

              <div className="form-group">
                <label>Seat Number</label>

                <input
                  type="text"
                  value={editingReservation.seatNumber}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label>First Name</label>

                <input
                  type="text"
                  value={editingReservation.firstName}
                  onChange={(e) =>
                    setEditingReservation({
                      ...editingReservation,
                      firstName: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Last Name</label>

                <input
                  type="text"
                  value={editingReservation.lastName}
                  onChange={(e) =>
                    setEditingReservation({
                      ...editingReservation,
                      lastName: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Email</label>

                <input
                  type="email"
                  value={editingReservation.email}
                  onChange={(e) =>
                    setEditingReservation({
                      ...editingReservation,
                      email: e.target.value,
                    })
                  }
                />
              </div>

              <div className="modal-buttons">
                <button
                  className="cancel-btn"
                  onClick={() => {
                    setIsEditing(false);
                    setEditingReservation(null);
                  }}
                >
                  Cancel
                </button>

                <button
                  className="save-btn"
                  onClick={handleSave}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )
}
    </div>
  );
}

export default Dashboard;