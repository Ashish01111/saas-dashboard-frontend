// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axios";
// import AdminDashboard from "./AdminDashboard";
// import UserDashboard from "./UserDashboard";
// export default function Dashboard() {
// const [data, setData] = useState(null);
// const [loading, setLoading] = useState(true);
// const navigate = useNavigate();
// useEffect(() => {
// api
// .get("/dashboard")
// .then((res) => setData(res.data))
// .catch((error) => {
// if (error.response?.status === 401) {
// localStorage.removeItem("token");
// navigate("/login", { replace: true });
// }
// })
// .finally(() => setLoading(false));
// }, [navigate]);
// if (loading) return <p>Loading dashboard...</p>;
// if (!data) return <p>Error loading dashboard</p>;
// return (
// <div>
// {data.type === "admin" ? (
// <AdminDashboard data={data} />
// ) : (
// <UserDashboard data={data} />
// )}
// </div>
// );
// }


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";
export default function Dashboard() {
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const navigate = useNavigate();
useEffect(() => {
api
.get("/dashboard")
.then((res) => setData(res.data))
.catch((error) => {
if (error.response?.status === 401) {
localStorage.removeItem("token");
navigate("/login", { replace: true });
}
})
.finally(() => setLoading(false));
}, [navigate]);
if (loading) return <p>Loading dashboard...</p>;
if (!data) return <p>Error loading dashboard</p>;
return (
<div>
{data.type === "admin" ? (
<AdminDashboard data={data} />
) : (
<UserDashboard data={data} />
)}
</div>
);
}