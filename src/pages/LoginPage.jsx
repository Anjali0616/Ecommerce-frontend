import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/layout/PageBanner";
import BrandLogos from "../components/layout/BrandLogos";
import Footer from "../components/layout/Footer";

function LoginPage() {
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Add your login logic here
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div>
      <PageBanner
        title="My Account"
        breadcrumbs={[
          { name: "Home", link: "/" },
          { name: "Pages", link: "/" },
          { name: "My Account" },
        ]}
      />

      <section className="py-20">
        <div className="container mx-auto px-4 flex justify-center">
          <div className="w-full max-w-md bg-white p-10 shadow-lg rounded-sm">
            <h2 className="text-2xl font-bold text-[#151875] text-center mb-2">
              Login
            </h2>
            <p className="text-[#8A8FB9] text-sm text-center mb-8">
              Please login using account detail bellow.
            </p>

            <form onSubmit={handleLogin} className="space-y-5">
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full border border-gray-200 px-5 py-4 text-sm outline-none rounded-sm focus:border-[#FB2E86] transition-colors"
              />
              <input
                type="password"
                name="password"
                value={data.password}
                onChange={handleChange}
                placeholder="Password"
                required
                className="w-full border border-gray-200 px-5 py-4 text-sm outline-none rounded-sm focus:border-[#FB2E86] transition-colors"
              />

              <p className="text-[#8A8FB9] text-sm cursor-pointer hover:text-[#FB2E86] transition-colors">
                Forgot your password?
              </p>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#FB2E86] text-white py-3.5 rounded-sm font-medium hover:bg-[#e02a78] transition-all duration-300 disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <p className="text-[#8A8FB9] text-sm text-center mt-6">
              Don't have an Account?
              <Link
                to="/signup"
                className="text-[#FB2E86] ml-1 hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </section>

      <BrandLogos />
      <Footer />
    </div>
  );
}

export default LoginPage;
