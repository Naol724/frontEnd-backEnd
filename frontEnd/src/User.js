import React, { useState, useEffect } from "react";

function User() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  // Fetch users from backend
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    fetch("http://localhost:5000/api/user")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log(err));
  };

  // Add a new user
  const handleAddUser = (e) => {
    e.preventDefault();
    const newUser = { name, age: Number(age), course };

    fetch("http://localhost:5000/api/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    })
      .then(res => res.json())
      .then(data => {
        setUsers([...users, data]);
        setName("");
        setAge("");
        setCourse("");
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ 
      padding: "40px 20px", 
      maxWidth: "600px", 
      margin: "50px auto", 
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", 
      backgroundColor: "#f5f6fa", 
      borderRadius: "15px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
    }}>
      <h1 style={{ 
        textAlign: "center", 
        color: "#2f3640", 
        marginBottom: "30px", 
        fontSize: "2rem" 
      }}>User Info</h1>

      <form onSubmit={handleAddUser} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{
            padding: "12px 15px",
            borderRadius: "8px",
            border: "1px solid #dcdde1",
            fontSize: "1rem",
            outline: "none"
          }}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
          style={{
            padding: "12px 15px",
            borderRadius: "8px",
            border: "1px solid #dcdde1",
            fontSize: "1rem",
            outline: "none"
          }}
        />
        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
          style={{
            padding: "12px 15px",
            borderRadius: "8px",
            border: "1px solid #dcdde1",
            fontSize: "1rem",
            outline: "none"
          }}
        />
        <button 
          type="submit" 
          style={{ 
            padding: "12px 0", 
            backgroundColor: "#0097e6", 
            color: "#fff", 
            fontSize: "1rem", 
            border: "none", 
            borderRadius: "8px",
            cursor: "pointer",
            transition: "0.3s"
          }}
          onMouseOver={e => e.target.style.backgroundColor = "#40739e"}
          onMouseOut={e => e.target.style.backgroundColor = "#0097e6"}
        >
          Add User
        </button>
      </form>

      <div style={{ marginTop: "30px" }}>
        {users.length === 0 ? (
          <p style={{ textAlign: "center", color: "#718093" }}>Loading...</p>
        ) : (
          users.map((user) => (
            <div 
              key={user.id} 
              style={{ 
                border: "1px solid #dcdde1", 
                borderRadius: "10px", 
                padding: "15px 20px", 
                margin: "10px 0", 
                backgroundColor: "#fff",
                transition: "0.3s",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
              }}
              onMouseOver={e => e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)"}
              onMouseOut={e => e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.05)"}
            >
              <p style={{ margin: "5px 0", fontWeight: "600", color: "#2f3640" }}>Name: {user.name}</p>
              <p style={{ margin: "5px 0", color: "#718093" }}>Age: {user.age}</p>
              <p style={{ margin: "5px 0", color: "#718093" }}>Course: {user.course}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default User;
