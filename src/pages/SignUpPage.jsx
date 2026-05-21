import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageBanner from "../components/layout/PageBanner";
import BrandLogos from "../components/layout/BrandLogos";
import Footer from "../components/layout/Footer";

function SignUpPage() {
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", username: "", password: "", role: "user" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Add your signup logic here
    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 1500);
  };

  return (
    <div>
      <PageBanner title="Create Account" breadcrumbs={[{ name: "Home", link: "/" }, { name: "Pages", link: "/" }, { name: "Create Account" }]} />

      <section className="py-20">
        <div className="container mx-auto px-4 flex justify-center">
          <div className="w-full max-w-md bg-white p-10 shadow-lg rounded-sm">
            <h2 className="text-2xl font-bold text-[#151875] text-center mb-2">Create Account</h2>
            <p className="text-[#8A8FB9] text-sm text-center mb-8">Please fill in the details below.</p>

            <form onSubmit={handleSignup} className="space-y-5">
              <input type="email" name="email" value={data.email} onChange={handleChange} placeholder="Email Address" required className="w-full border border-gray-200 px-5 py-4 text-sm outline-none rounded-sm focus:border-[#FB2E86] transition-colors" />
              <input type="text" name="username" value={data.username} onChange={handleChange} placeholder="Username" required className="w-full border border-gray-200 px-5 py-4 text-sm outline-none rounded-sm focus:border-[#FB2E86] transition-colors" />
              <input type="password" name="password" value={data.password} onChange={handleChange} placeholder="Password" required className="w-full border border-gray-200 px-5 py-4 text-sm outline-none rounded-sm focus:border-[#FB2E86] transition-colors" />
              <button type="submit" disabled={loading} className="w-full bg-[#FB2E86] text-white py-3.5 rounded-sm font-medium hover:bg-[#e02a78] transition-all duration-300 disabled:opacity-60">{loading ? "Creating..." : "Sign Up"}</button>
            </form>

            <p className="text-[#8A8FB9] text-sm text-center mt-6">
              Already have an account? <Link to="/login" className="text-[#FB2E86] ml-1 hover:underline">Login</Link>
            </p>
          </div>
        </div>
      </section>

      <BrandLogos />
      <Footer />
    </div>
  );
}

export default SignUpPage;
