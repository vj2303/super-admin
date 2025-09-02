import React from 'react'

interface SignupData {
  id: number
  email: string
  name: string
  phoneNumber: string
  gender: string
  signupDate: string
}

const page = () => {
  // Sample signup data
  const signupData: SignupData[] = [
    {
      id: 1,
      email: "john.doe@email.com",
      name: "John Doe",
      phoneNumber: "+1 (555) 123-4567",
      gender: "Male",
      signupDate: "2024-01-15"
    },
    {
      id: 2,
      email: "jane.smith@email.com",
      name: "Jane Smith",
      phoneNumber: "+1 (555) 987-6543",
      gender: "Female",
      signupDate: "2024-01-16"
    },
    {
      id: 3,
      email: "alex.johnson@email.com",
      name: "Alex Johnson",
      phoneNumber: "+1 (555) 456-7890",
      gender: "Non-binary",
      signupDate: "2024-01-17"
    },
    {
      id: 4,
      email: "sarah.wilson@email.com",
      name: "Sarah Wilson",
      phoneNumber: "+1 (555) 234-5678",
      gender: "Female",
      signupDate: "2024-01-18"
    },
    {
      id: 5,
      email: "mike.brown@email.com",
      name: "Mike Brown",
      phoneNumber: "+1 (555) 345-6789",
      gender: "Male",
      signupDate: "2024-01-19"
    }
  ]

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">User Signups</h1>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-red-100 border-b border-red-200">
            <h2 className="text-xl font-semibold text-red-800">
              Total Signups: {signupData.length}
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    #
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Phone Number
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Gender
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Signup Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {signupData.map((user, index) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.phoneNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.gender === 'Male' ? 'bg-red-100 text-red-800' :
                        user.gender === 'Female' ? 'bg-red-100 text-red-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {user.gender}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(user.signupDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page
