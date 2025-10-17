import Link from 'next/link';
import { User, Mail, Phone, MapPin, School, Eye, EyeOff } from 'lucide-react';

export default function SignUp() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f0fdf4] via-white to-white flex items-center justify-center p-4 md:p-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-[0_24px_64px_-20px_rgba(15,118,110,0.35)] overflow-hidden border border-emerald-100">
        <div className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-500 p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB4PSIwIiB5PSIwIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSgzMCkiPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIyIiBoZWlnaHQ9IjIiIGZpbGw9IiNmZmZmZmYiPjwvcmVjdD48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcGF0dGVybikiPjwvcmVjdD48L3N2Zz4=')]"></div>
          </div>
          <h1 className="text-3xl font-bold text-white relative z-10">Create Your Account</h1>
          <p className="text-emerald-100 mt-2 relative z-10">Join Visdom Waves today and start your learning journey</p>
        </div>
        
        <div className="p-8 bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-400">
          <div className="px-2 pb-6">
            <form className="space-y-6" action="/dashboard" method="get">
              {/* Step 1: Mobile Number */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-emerald-900">Mobile Number</h3>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-emerald-900">Mobile Number</label>
                  <div className="relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 text-emerald-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <input
                      type="tel"
                      name="mobile"
                      placeholder="Enter your mobile number"
                      className="w-full pl-14 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Security PIN */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-emerald-900">Security</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-900">PIN</label>
                    <div className="relative group">
                      <input
                        type="password"
                        name="pin"
                        placeholder="4-digit PIN"
                        maxLength={4}
                        className="w-full pl-4 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-900">Confirm PIN</label>
                    <div className="relative group">
                      <input
                        type="password"
                        name="confirmPin"
                        placeholder="Confirm PIN"
                        maxLength={4}
                        className="w-full pl-4 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Parent Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-emerald-900">Parent Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-900">Parent Name</label>
                    <div className="relative group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 text-emerald-400">
                        <User className="h-5 w-5" />
                      </div>
                      <input
                        type="text"
                        name="parentName"
                        placeholder="First name"
                        className="w-full pl-14 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-900">Surname</label>
                    <div className="relative group">
                      <input
                        type="text"
                        name="parentSurname"
                        placeholder="Last name"
                        className="w-full pl-4 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-emerald-900">Email</label>
                  <div className="relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 text-emerald-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter email address"
                      className="w-full pl-14 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-emerald-900">Address</label>
                  <div className="relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 text-emerald-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <textarea
                      name="address"
                      placeholder="Enter full address"
                      rows={3}
                      className="w-full pl-14 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Step 4: Child Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-emerald-900">Child Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-900">Child Name</label>
                    <div className="relative group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 text-emerald-400">
                        <User className="h-5 w-5" />
                      </div>
                      <input
                        type="text"
                        name="childName"
                        placeholder="Child's name"
                        className="w-full pl-14 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-900">Date of Birth</label>
                    <div className="relative group">
                      <input
                        type="date"
                        name="dob"
                        className="w-full pl-4 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-900">Class</label>
                    <div className="relative group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 text-emerald-400">
                        <School className="h-5 w-5" />
                      </div>
                      <select
                        name="class"
                        className="w-full pl-14 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200"
                      >
                        <option value="">Select class</option>
                        <option value="1">Class 1</option>
                        <option value="2">Class 2</option>
                        <option value="3">Class 3</option>
                        <option value="4">Class 4</option>
                        <option value="5">Class 5</option>
                        <option value="6">Class 6</option>
                        <option value="7">Class 7</option>
                        <option value="8">Class 8</option>
                        <option value="9">Class 9</option>
                        <option value="10">Class 10</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-emerald-900">School Name</label>
                    <div className="relative group">
                      <input
                        type="text"
                        name="schoolName"
                        placeholder="School name"
                        className="w-full pl-4 pr-4 py-3.5 border border-emerald-100 rounded-xl bg-white text-emerald-900 placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-500 shadow-sm transition-all duration-300 hover:border-emerald-200"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-500 text-white py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-opacity-60"
              >
                Create Account
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-white text-sm">
                Already have an account?{' '}
                <Link href="/signin" className="text-white font-semibold hover:text-[#e8e8e8] transition-colors">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
