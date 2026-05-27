import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import PieSpendings from "./components/organisms/graphics/PieSpendings";
import TransactionForm from "./components/atoms/TransactionForm";
import Login from "./pages/Login";

function App() {
  return (

    <MainLayout >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/form" element={<TransactionForm type="spending" category={null} onBack={() => {}} onSuccess={() => {}} />} />

        {/* <Route path="/slide" element={<SlidingContainer />} /> */}
        <Route path="/pie" element={<PieSpendings totalSpendings={4800}  totalIncomes={3000}/>} />
      </Routes>
    </MainLayout>

  );
}

export default App;
