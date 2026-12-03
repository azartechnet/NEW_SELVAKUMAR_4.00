"use client";

import {useEffect, useState} from "react";

export default function Home() {
    const [students, setStudents] = useState([]);
    useEffect(() => {
        fetch("/api/students")
            .then((res) => res.json())
            .then((data) => setStudents(data));
    }, []);
    return (
        <div>
            <h1>Students List</h1>
            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                        {student.name} - Age: {student.age}
                    </li>
                ))}
            </ul>
        </div>
    );
}
