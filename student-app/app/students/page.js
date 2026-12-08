
"use client";

import { useState, useEffect } from "react";

export default function Students() {

    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [editId, setEditId] = useState(null);

    // GET API
    async function getStudents() {
        try {
            const response = await fetch("/api/students");
            const data = await response.json();

            setStudents(data);
        }
        catch (error) {
            console.log("Error fetching students:", error);
        }
    }

    useEffect(() => {
        getStudents();
    }, []);

    // POST API - CREATE
    async function addStudent(e) {
        e.preventDefault();

        try {
            const response = await fetch("/api/students", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    age: Number(age)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Unable to add student");
                return;
            }

            alert("Student Added Successfully!");

            setName("");
            setAge("");

            getStudents();
        }
        catch (error) {
            console.log("Error adding student:", error);
        }
    }

    // EDIT - GET SELECTED STUDENT
    function editStudent(student) {

        setEditId(student.id || student._id);
        setName(student.name);
        setAge(student.age);

    }

    // PUT API - UPDATE
    async function updateStudent(e) {

        e.preventDefault();

        try {

            const response = await fetch(
                "/api/students?id=" + editId,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: name,
                        age: Number(age)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Unable to update student");
                return;
            }

            alert("Student Updated Successfully!");

            setName("");
            setAge("");
            setEditId(null);

            getStudents();

        }
        catch (error) {
            console.log("Update error:", error);
        }
    }

    // CANCEL EDIT
    function cancelEdit() {

        setName("");
        setAge("");
        setEditId(null);

    }

    // DELETE API
    async function deleteStudent(id) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) return;

        try {

            const response = await fetch(
                "/api/students?id=" + id,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                alert("Unable to delete student");
                return;
            }

            alert("Student Deleted Successfully!");

            getStudents();

        }
        catch (error) {
            console.log("Delete error:", error);
        }
    }

    return (

        <div className="container mt-5">

            <h2 className="text-center text-primary mb-4">
                Student Management System
            </h2>

            {/* STUDENT FORM */}

            <div className="card shadow mb-4">

                <div className="card-header bg-primary text-white">

                    <h5 className="mb-0">
                        {editId ? "Update Student" : "Add New Student"}
                    </h5>

                </div>

                <div className="card-body">

                    <form onSubmit={editId ? updateStudent : addStudent}>

                        <div className="mb-3">

                            <label className="form-label">
                                Student Name
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter student name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Student Age
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                placeholder="Enter age"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                min="1"
                                required
                            />

                        </div>

                        <button
                            className={`btn ${editId ? "btn-warning" : "btn-success"}`}
                            type="submit"
                        >

                            {editId ? "Update Student" : "Add Student"}

                        </button>

                        {editId && (

                            <button
                                type="button"
                                className="btn btn-secondary ms-2"
                                onClick={cancelEdit}
                            >
                                Cancel
                            </button>

                        )}

                    </form>

                </div>

            </div>


            {/* STUDENT TABLE */}

            <div className="card shadow">

                <div className="card-header bg-dark text-white">

                    <h5 className="mb-0">
                        Student List
                    </h5>

                </div>

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-bordered table-hover table-striped">

                            <thead className="table-primary">

                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Age</th>
                                    <th>Action</th>
                                </tr>

                            </thead>

                            <tbody>

                                {students.length > 0 ? (

                                    students.map((student) => (

                                        <tr key={student.id || student._id}>

                                            <td>
                                                {student.id || student._id}
                                            </td>

                                            <td>{student.name}</td>

                                            <td>{student.age}</td>

                                            <td>

                                                <button
                                                    className="btn btn-warning btn-sm me-2"
                                                    onClick={() => editStudent(student)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => deleteStudent(student.id || student._id)}
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="4" className="text-center text-danger">
                                            No Students Found
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );
}
