// import CustomersList from "./components/CustomersList/CustomersList";
// import doubleTick from "./assets/Doubletick Logo.png";
// import "./App.css";

// function App() {
//   return (
//     <div className="app">
//       <header>
//         <div className="header-content">
//           <div className="logo">
//             <img src={doubleTick} alt="DoubleTick" />
            
//           </div>
//           <div className="header-title">
//             <h1>All Customers</h1>
//             <span className="customer-count">1230</span>
//           </div>
//         </div>
//       </header>
//       <main>
//         <CustomersList />
//       </main>
//     </div>
//   );
// }

// export default App;
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Trade from "./pages/Trade";
import Portfolio from "./pages/Portfolio";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/trade" element={<Trade />} />
            <Route path="/portfolio" element={<Portfolio />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;
