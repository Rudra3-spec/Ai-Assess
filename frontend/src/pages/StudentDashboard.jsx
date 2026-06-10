import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const StudentDashboard = () => {
  const [tests, setTests] = useState([]);

  useEffect(() => {
    const fetchTests = async () => {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.get(
        "http://localhost:5000/api/tests",
        config,
      );
      setTests(data);
    };
    fetchTests();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Available Assessments
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tests.map((test) => (
          <div
            key={test._id}
            className="bg-white p-6 rounded-xl shadow-md border-t-4 border-indigo-500"
          >
            <span className="text-xs font-bold uppercase text-indigo-500">
              {test.domain}
            </span>
            <h2 className="text-xl font-bold mt-1">{test.title}</h2>
            <p className="text-gray-500 text-sm mt-2">
              Questions: {test.questions.length}
            </p>
            <Link
              to={`/test/${test._id}`}
              className="mt-4 block text-center bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
            >
              Start Test
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
