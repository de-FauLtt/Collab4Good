// // // // import { useState } from 'react';
// // // // import {
// // // //   LucideBuilding,
// // // //   LucideUser,
// // // //   LucideMail,
// // // //   LucideUnlock,
// // // //   LucideMapPin,
// // // //   LucidePhone,
// // // //   LucideUsers,
// // // //   LucideHandshake,
// // // //   LucideStar,
// // // //   LucideLayoutDashboard,
// // // //   LucideTrophy,
// // // //   LucideCreditCard,
// // // //   LucideBox,
// // // //   LucideHeart,
// // // //   LucideBadgeDollarSign,
// // // //   LucideUpload,
// // // //   LucideDownload,
// // // //   LucideGlobe,
// // // //   LucideSearch,
// // // //   LucideFilter,
// // // //   LucideEdit,
// // // //   LucideInfo
// // // // } from 'lucide-react';

// // // // // =======================================
// // // // // Main App Component
// // // // // This component manages the state and renders the correct page.
// // // // // =======================================

// // // // // --- MOCK DATA (Consolidated for all pages) ---
// // // // const ngoData = {
// // // //   name: 'Unity Foundation',
// // // //   totalCredits: 1250,
// // // //   resourcesListed: 45,
// // // //   resourcesClaimed: 28,
// // // // };

// // // // const myResources = [
// // // //   { id: 1, name: '100 Medical Masks', category: 'Medical Supplies', status: 'Available', credits: 50 },
// // // //   { id: 2, name: 'Office Desk', category: 'Office Equipment', status: 'Claimed', credits: 20 },
// // // //   { id: 3, name: 'Volunteer Hours (20)', category: 'Services', status: 'Available', credits: 100 },
// // // //   { id: 4, name: 'Laptop', category: 'Electronics', status: 'Claimed', credits: 150 },
// // // // ];

// // // // const leaderboardData = {
// // // //   topDonors: [
// // // //     { id: 1, name: 'John Smith', donations: 5000 },
// // // //     { id: 2, name: 'Jane Doe', donations: 3200 },
// // // //     { id: 3, name: 'Alex Johnson', donations: 1800 },
// // // //   ],
// // // //   topNgos: [
// // // //     { id: 1, name: 'Global Aid Alliance', credits: 25000 },
// // // //     { id: 2, name: 'Unity Foundation', credits: 18750 },
// // // //     { id: 3, name: 'Community Care Network', credits: 15400 },
// // // //     { id: 4, name: 'Hope & Humanity', credits: 12100 },
// // // //     { id: 5, name: 'Eco Warriors', credits: 9800 },
// // // //   ],
// // // // };

// // // // const availableResources = [
// // // //   { id: 1, ngo: 'Community Care Network', name: '45 Blankets', category: 'Shelter', location: 'New York, NY', credits: 75, availability: 'Available', country: 'USA' },
// // // //   { id: 2, ngo: 'Hope & Humanity', name: 'Water Filters (10)', category: 'Medical Supplies', location: 'Chicago, IL', credits: 120, availability: 'Available', country: 'USA' },
// // // //   { id: 3, ngo: 'Eco Warriors', name: 'Solar Panels', category: 'Equipment', location: 'Los Angeles, CA', credits: 200, availability: 'Available', country: 'USA' },
// // // //   { id: 4, ngo: 'Global Health NGO', name: 'First Aid Kits', category: 'Medical Supplies', location: 'London, UK', credits: 100, availability: 'Available', country: 'UK' },
// // // //   { id: 5, ngo: 'Aidez la France', name: 'Warm Clothing', category: 'Shelter', location: 'Paris, France', credits: 50, availability: 'Available', country: 'France' },
// // // //   { id: 6, ngo: 'Aid for All', name: 'School Supplies', category: 'Education', location: 'Berlin, Germany', credits: 80, availability: 'Available', country: 'Germany' },
// // // // ];

// // // // const incomingRequests = [
// // // //   { id: 1, resourceName: 'Laptop', requestedBy: 'Community First', status: 'Pending', quantity: 1 },
// // // //   { id: 2, resourceName: 'Office Desk', requestedBy: 'Green Earth Foundation', status: 'Pending', quantity: 2 },
// // // //   { id: 3, resourceName: '100 Medical Masks', requestedBy: 'Health United', status: 'Approved', quantity: 100 },
// // // // ];

// // // // const myOutboundRequests = [
// // // //   { id: 1, resourceName: '45 Blankets', requestedFrom: 'Community Care Network', status: 'Pending' },
// // // //   { id: 2, resourceName: 'Water Filters (10)', requestedFrom: 'Hope & Humanity', status: 'Approved' },
// // // //   { id: 3, resourceName: 'Laptop', requestedFrom: 'Tech Aid', status: 'Pending' },
// // // // ];

// // // // const allRequests = [
// // // //   ...incomingRequests.map(req => ({ ...req, key: `incoming-${req.id}` })),
// // // //   ...myOutboundRequests.map(req => ({ ...req, key: `outbound-${req.id}`, requestedBy: 'You' }))
// // // // ];

// // // // const donorData = {
// // // //   name: 'John Smith',
// // // //   totalDonations: 5000,
// // // //   favoriteNgos: 3,
// // // // };

// // // // const donationHistory = [
// // // //   { id: 1, ngo: 'Unity Foundation', amount: 1000, date: '2023-01-15' },
// // // //   { id: 2, ngo: 'Global Aid Alliance', amount: 2500, date: '2023-03-22' },
// // // //   { id: 3, ngo: 'Community Care Network', amount: 500, date: '2023-05-10' },
// // // // ];

// // // // const ngosForDonor = [
// // // //   { id: 1, name: 'Global Aid Alliance', website: 'https://globalaid.org', credits: 25000, isFavorite: true },
// // // //   { id: 2, name: 'Unity Foundation', website: 'https://unityfoundation.org', credits: 18750, isFavorite: true },
// // // //   { id: 3, name: 'Community Care Network', website: 'https://communitycare.org', credits: 15400, isFavorite: false },
// // // //   { id: 4, name: 'Hope & Humanity', website: 'https://hopehumanity.org', credits: 12100, isFavorite: false },
// // // //   { id: 5, name: 'Eco Warriors', website: 'https://ecowarriors.org', credits: 9800, isFavorite: false },
// // // //   { id: 6, name: 'Future Forward', website: 'https://futureforward.org', credits: 7500, isFavorite: true },
// // // //   { id: 7, name: 'Healthy Hearts', website: 'https://healthyhearts.org', credits: 5200, isFavorite: false },
// // // // ];

// // // // // --- Sub-Component Definitions ---
// // // // const SidebarItem = ({ icon: Icon, text, view, currentView, onClick }) => (
// // // //   <li>
// // // //     <button
// // // //       onClick={() => onClick(view)}
// // // //       className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors duration-200 ${currentView === view ? 'bg-indigo-100 text-indigo-700 font-semibold' : 'text-gray-600 hover:bg-gray-100'}`}
// // // //     >
// // // //       <Icon size={20} />
// // // //       <span>{text}</span>
// // // //     </button>
// // // //   </li>
// // // // );

// // // // // --- NGO Dashboard Pages ---
// // // // const NgoDashboardPage = ({ setNgoDashboardView }) => (
// // // //   <div className="p-8 flex-1">
// // // //     <div className="mb-8 flex justify-between items-center">
// // // //       <h2 className="text-3xl font-bold text-gray-800">NGO Dashboard</h2>
// // // //       <div className="flex items-center space-x-2">
// // // //         <img src="https://generativelanguage.googleapis.com/v1beta/files/uploaded:image_0a2a3b.png-c3cac058-a4c3-4e45-9690-b88d69433a28?alt=media" alt="NGO Logo" className="w-10 h-10 rounded-full border-2 border-indigo-500" />
// // // //       </div>
// // // //     </div>
// // // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
// // // //       <div className="bg-white rounded-2xl shadow-md p-6 flex items-center space-x-4">
// // // //         <div className="p-3 bg-indigo-100 text-indigo-500 rounded-full">
// // // //           <LucideBox size={24} />
// // // //         </div>
// // // //         <div>
// // // //           <p className="text-gray-500 text-sm">Resources</p>
// // // //           <p className="text-2xl font-bold text-gray-800">{ngoData.resourcesListed}</p>
// // // //         </div>
// // // //       </div>
// // // //       <div className="bg-white rounded-2xl shadow-md p-6 flex items-center space-x-4">
// // // //         <div className="p-3 bg-indigo-100 text-indigo-500 rounded-full">
// // // //           <LucideHeart size={24} />
// // // //         </div>
// // // //         <div>
// // // //           <p className="text-gray-500 text-sm">Requests</p>
// // // //           <p className="text-2xl font-bold text-gray-800">{ngoData.resourcesClaimed}</p>
// // // //         </div>
// // // //       </div>
// // // //       <div className="bg-white rounded-2xl shadow-md p-6 flex items-center space-x-4">
// // // //         <div className="p-3 bg-indigo-100 text-indigo-500 rounded-full">
// // // //           <LucideBuilding size={24} />
// // // //         </div>
// // // //         <div>
// // // //           <p className="text-gray-500 text-sm">Collaborations</p>
// // // //           <p className="text-2xl font-bold text-gray-800">123</p>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// // // //       <div className="bg-white rounded-2xl shadow-md p-6">
// // // //         <h3 className="text-xl font-semibold text-gray-800 mb-4">Share a Resource</h3>
// // // //         <form className="space-y-4">
// // // //           <div>
// // // //             <label className="block text-gray-700 font-medium mb-1">Resource Title</label>
// // // //             <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="" />
// // // //           </div>
// // // //           <div>
// // // //             <label className="block text-gray-700 font-medium mb-1">Quantity</label>
// // // //             <input type="number" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g., 50" min="1" />
// // // //           </div>
// // // //           <button type="submit" className="w-full py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200">
// // // //             Share Resource
// // // //           </button>
// // // //         </form>
// // // //       </div>
// // // //       <div className="bg-white rounded-2xl shadow-md p-6">
// // // //         <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activities</h3>
// // // //         <ul className="space-y-3 text-gray-600">
// // // //           <li className="flex items-start">
// // // //             <span className="text-indigo-500 mr-2">&bull;</span>
// // // //             <span>New resource "Laptop Donation" uploaded</span>
// // // //           </li>
// // // //           <li className="flex items-start">
// // // //             <span className="text-indigo-500 mr-2">&bull;</span>
// // // //             <span>Requested 5 units of "Office Supplies"</span>
// // // //           </li>
// // // //         </ul>
// // // //       </div>
// // // //     </div>
// // // //   </div>
// // // // );

// // // // const NgoLeaderboardPage = ({ leaderboardData }) => (
// // // //   <div className="p-8 flex-1">
// // // //     <div className="mb-8">
// // // //       <h2 className="text-3xl font-bold text-gray-800">Leaderboard</h2>
// // // //       <p className="text-gray-600 mt-2">See how you and other organizations rank!</p>
// // // //     </div>
// // // //     <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
// // // //       <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 flex flex-col border-t-8 border-indigo-500">
// // // //         <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center justify-center space-x-2">
// // // //           <LucideBuilding size={24} className="text-indigo-500" />
// // // //           <span>Top NGOs by Credits</span>
// // // //         </h3>
// // // //         <ul className="divide-y divide-gray-200">
// // // //           {leaderboardData.topNgos.map((ngo, index) => (
// // // //             <li key={ngo.id} className="py-4 flex items-center justify-between">
// // // //               <div className="flex items-center space-x-3">
// // // //                 <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
// // // //                 <span className="font-medium text-gray-800">{ngo.name}</span>
// // // //               </div>
// // // //               <span className="text-yellow-600 font-semibold flex items-center space-x-1">
// // // //                 <LucideBadgeDollarSign size={16} />
// // // //                 <span>{ngo.credits.toLocaleString()} credits</span>
// // // //               </span>
// // // //             </li>
// // // //           ))}
// // // //         </ul>
// // // //       </div>
// // // //       <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 flex flex-col border-t-8 border-green-500">
// // // //         <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center justify-center space-x-2">
// // // //           <LucideUser size={24} className="text-green-500" />
// // // //           <span>Top Donors</span>
// // // //         </h3>
// // // //         <ul className="divide-y divide-gray-200">
// // // //           {leaderboardData.topDonors.map((donor, index) => (
// // // //             <li key={donor.id} className="py-4 flex items-center justify-between">
// // // //               <div className="flex items-center space-x-3">
// // // //                 <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
// // // //                 <span className="font-medium text-gray-800">{donor.name}</span>
// // // //               </div>
// // // //               <span className="text-green-600 font-semibold">${donor.donations.toLocaleString()}</span>
// // // //             </li>
// // // //           ))}
// // // //         </ul>
// // // //       </div>
// // // //     </div>
// // // //   </div>
// // // // );

// // // // const AvailableResourcesPage = ({ setNgoDashboardView }) => {
// // // //   const [searchTerm, setSearchTerm] = useState('');
// // // //   const [selectedCountry, setSelectedCountry] = useState('All');
// // // //   const countries = ['All', ...new Set(availableResources.map(resource => resource.country))];

// // // //   const filteredResources = availableResources.filter(resource =>
// // // //     (selectedCountry === 'All' || resource.country === selectedCountry) &&
// // // //     (resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // //     resource.category.toLowerCase().includes(searchTerm.toLowerCase()))
// // // //   );

// // // //   return (
// // // //     <div className="p-8 flex-1">
// // // //       <h2 className="text-3xl font-bold text-gray-800 mb-4">Browse Available Resources</h2>
// // // //       <p className="text-gray-600 mb-6">Find resources shared by other NGOs in the network.</p>
      
// // // //       <div className="flex space-x-4 mb-6">
// // // //         <button
// // // //           onClick={() => setNgoDashboardView('dashboard')}
// // // //           className="py-2 px-6 rounded-full font-semibold transition-colors duration-200 bg-indigo-600 text-white shadow-md"
// // // //         >
// // // //           My Idle Resources
// // // //         </button>
// // // //       </div>

// // // //       <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
// // // //         <div className="relative flex-1">
// // // //           <LucideSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
// // // //           <input
// // // //             type="text"
// // // //             placeholder="Search resources by name or category..."
// // // //             value={searchTerm}
// // // //             onChange={(e) => setSearchTerm(e.target.value)}
// // // //             className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// // // //           />
// // // //         </div>
// // // //         <div className="relative">
// // // //           <select
// // // //             value={selectedCountry}
// // // //             onChange={(e) => setSelectedCountry(e.target.value)}
// // // //             className="w-full pl-4 pr-10 py-3 rounded-full border border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
// // // //           >
// // // //             {countries.map(country => (
// // // //               <option key={country} value={country}>{country}</option>
// // // //             ))}
// // // //           </select>
// // // //           <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
// // // //             <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
// // // //               <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
// // // //             </svg>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // // //         {filteredResources.map(resource => (
// // // //           <div key={resource.id} className="bg-white rounded-2xl shadow-md p-6">
// // // //             <h3 className="text-xl font-semibold text-gray-800">{resource.name}</h3>
// // // //             <p className="text-gray-500 text-sm mt-1">{resource.category}</p>
// // // //             <p className="text-gray-600 mt-4">{resource.ngo}</p>
// // // //             <div className="flex items-center space-x-2 text-gray-500 mt-2">
// // // //               <LucideMapPin size={16} />
// // // //               <span>{resource.location}</span>
// // // //             </div>
// // // //             <button className="mt-4 w-full py-2 px-4 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-colors duration-200">
// // // //               Request Resource
// // // //             </button>
// // // //           </div>
// // // //         ))}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // const RequestsPage = ({ allRequests }) => {
// // // //   const [searchTerm, setSearchTerm] = useState('');
// // // //   const [selectedStatus, setSelectedStatus] = useState('All');
// // // //   const [requestsView, setRequestsView] = useState('incoming');

// // // //   const incomingStatuses = ['All', ...new Set(incomingRequests.map(request => request.status))];
// // // //   const myRequestStatuses = ['All', ...new Set(myOutboundRequests.map(request => request.status))];

// // // //   const currentRequests = requestsView === 'incoming' ? incomingRequests : myOutboundRequests;
// // // //   const statuses = requestsView === 'incoming' ? incomingStatuses : myRequestStatuses;

// // // //   const filteredRequests = currentRequests.filter(request =>
// // // //     (selectedStatus === 'All' || request.status === selectedStatus) &&
// // // //     (request.resourceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // //       (requestsView === 'incoming' && request.requestedBy && request.requestedBy.toLowerCase().includes(searchTerm.toLowerCase())) ||
// // // //       (requestsView === 'my_requests' && request.requestedFrom && request.requestedFrom.toLowerCase().includes(searchTerm.toLowerCase()))
// // // //     )
// // // //   );

// // // //   const getStatusClass = (status) => {
// // // //     switch (status) {
// // // //       case 'Pending':
// // // //         return 'bg-yellow-100 text-yellow-800';
// // // //       case 'Approved':
// // // //         return 'bg-green-100 text-green-800';
// // // //       case 'Rejected':
// // // //         return 'bg-red-100 text-red-800';
// // // //       default:
// // // //         return 'bg-gray-100 text-gray-800';
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="p-8 flex-1">
// // // //       <h2 className="text-3xl font-bold text-gray-800 mb-4">Requests</h2>
// // // //       <p className="text-gray-600 mb-6">Manage all requests from and to other NGOs.</p>
      
// // // //       {/* Navigation buttons for different request types */}
// // // //       <div className="flex space-x-4 mb-6">
// // // //         <button
// // // //           onClick={() => { setRequestsView('incoming'); setSelectedStatus('All'); setSearchTerm(''); }}
// // // //           className={`py-2 px-6 rounded-full font-semibold transition-colors duration-200 ${
// // // //             requestsView === 'incoming' ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
// // // //           }`}
// // // //         >
// // // //           Incoming Requests
// // // //         </button>
// // // //         <button
// // // //           onClick={() => { setRequestsView('my_requests'); setSelectedStatus('All'); setSearchTerm(''); }}
// // // //           className={`py-2 px-6 rounded-full font-semibold transition-colors duration-200 ${
// // // //             requestsView === 'my_requests' ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
// // // //           }`}
// // // //         >
// // // //           My Requests
// // // //         </button>
// // // //       </div>

// // // //       <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
// // // //         <div className="relative flex-1">
// // // //           <LucideSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
// // // //           <input
// // // //             type="text"
// // // //             placeholder="Search requests by name or NGO..."
// // // //             value={searchTerm}
// // // //             onChange={(e) => setSearchTerm(e.target.value)}
// // // //             className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// // // //           />
// // // //         </div>
// // // //         <div className="relative">
// // // //           <select
// // // //             value={selectedStatus}
// // // //             onChange={(e) => setSelectedStatus(e.target.value)}
// // // //             className="w-full pl-4 pr-10 py-3 rounded-full border border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
// // // //           >
// // // //             {statuses.map(status => (
// // // //               <option key={status} value={status}>{status}</option>
// // // //             ))}
// // // //           </select>
// // // //           <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
// // // //             <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
// // // //               <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
// // // //             </svg>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       <div className="bg-white rounded-2xl shadow-md p-6">
// // // //         <div className="overflow-x-auto">
// // // //           <table className="min-w-full divide-y divide-gray-200">
// // // //             <thead className="bg-gray-50">
// // // //               <tr>
// // // //                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-lg">
// // // //                   Resource Name
// // // //                 </th>
// // // //                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// // // //                   Quantity
// // // //                 </th>
// // // //                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// // // //                   {requestsView === 'incoming' ? 'Requested By' : 'Requested From'}
// // // //                 </th>
// // // //                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-lg">
// // // //                   Status
// // // //                 </th>
// // // //               </tr>
// // // //             </thead>
// // // //             <tbody className="bg-white divide-y divide-gray-200">
// // // //               {filteredRequests.map(request => (
// // // //                 <tr key={request.key} className="hover:bg-gray-50">
// // // //                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{request.resourceName}</td>
// // // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{request.quantity}</td>
// // // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{request.requestedBy || request.requestedFrom || 'N/A'}</td>
// // // //                   <td className="px-6 py-4 whitespace-nowrap text-sm">
// // // //                     <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(request.status)}`}>
// // // //                       {request.status}
// // // //                     </span>
// // // //                   </td>
// // // //                 </tr>
// // // //               ))}
// // // //             </tbody>
// // // //           </table>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // const NgoProfilePage = () => {
// // // //   const profileData = [
// // // //     { id: 1, label: 'NGO Name', value: 'Unity Foundation', type: 'text' },
// // // //     { id: 2, label: 'Location', value: 'San Francisco, CA', type: 'text' },
// // // //     { id: 3, label: 'Contact Email', value: 'contact@unityfoundation.org', type: 'email' },
// // // //     { id: 4, label: 'Resources Listed', value: '45', type: 'info' },
// // // //     { id: 5, label: 'Collaborations', value: '123', type: 'info' },
// // // //   ];
  
// // // //   return (
// // // //     <div className="p-8 flex-1">
// // // //       <div className="mb-8">
// // // //         <h2 className="text-3xl font-bold text-gray-800">Profile</h2>
// // // //         <p className="text-gray-600 mt-2">Edit your NGO's information and details.</p>
// // // //       </div>
// // // //       <div className="bg-white rounded-2xl shadow-md p-6 max-w-2xl mx-auto">
// // // //         <div className="flex flex-col items-center mb-6">
// // // //           <img src="https://generativelanguage.googleapis.com/v1beta/files/uploaded:image_0a2a3b.png-c3cac058-a4c3-4e45-9690-b88d69433a28?alt=media" alt="NGO Logo" className="w-20 h-20 rounded-full border-2 border-indigo-500 mb-2" />
// // // //           <h3 className="text-xl font-semibold text-gray-800">Unity Foundation</h3>
// // // //           <p className="text-gray-500 text-sm">San Francisco, CA</p>
// // // //         </div>
// // // //         <form className="space-y-4">
// // // //           {profileData.map(item => (
// // // //             <div key={item.id}>
// // // //               <label className="block text-gray-700 font-medium mb-1">{item.label}</label>
// // // //               {item.type === 'info' ? (
// // // //                 <p className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-600">{item.value}</p>
// // // //               ) : (
// // // //                 <input
// // // //                   type={item.type}
// // // //                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// // // //                   defaultValue={item.value}
// // // //                 />
// // // //               )}
// // // //             </div>
// // // //           ))}
// // // //           <button type="submit" className="w-full py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200">
// // // //             Save Changes
// // // //           </button>
// // // //         </form>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // const NgoApp = ({ setCurrentView }) => {
// // // //   const [ngoDashboardView, setNgoDashboardView] = useState('dashboard');
// // // //   const Sidebar = ({ currentView, onClick }) => (
// // // //     <nav className="bg-white p-4 w-64 min-h-screen border-r border-gray-200">
// // // //       <div className="flex items-center space-x-2 mb-8">
// // // //         <img src="https://generativelanguage.googleapis.com/v1beta/files/uploaded:image_0a2a3b.png-c3cac058-a4c3-4e45-9690-b88d69433a28?alt=media" alt="Collab for Good Logo" className="w-10 h-10 rounded-full" />
// // // //         <span className="text-xl font-bold text-gray-800">Collab for Good</span>
// // // //       </div>
// // // //       <ul className="space-y-2">
// // // //         <SidebarItem icon={LucideLayoutDashboard} text="Dashboard" view="dashboard" currentView={currentView} onClick={onClick} />
// // // //         <SidebarItem icon={LucideTrophy} text="Leaderboard" view="leaderboard" currentView={currentView} onClick={onClick} />
// // // //         <SidebarItem icon={LucideBox} text="Available Resources" view="available-resources" currentView={currentView} onClick={onClick} />
// // // //         <SidebarItem icon={LucideDownload} text="Requests" view="requests" currentView={currentView} onClick={onClick} />
// // // //         <SidebarItem icon={LucideUser} text="Profile" view="profile" currentView={currentView} onClick={onClick} />
// // // //       </ul>
// // // //       <div className="mt-auto pt-8 border-t border-gray-200">
// // // //         <button onClick={() => setCurrentView('homepage')} className="flex items-center space-x-2 w-full p-2 text-red-500 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors duration-200">
// // // //           <LucideUser size={18} />
// // // //           <span>Logout</span>
// // // //         </button>
// // // //       </div>
// // // //     </nav>
// // // //   );

// // // //   return (
// // // //     <div className="bg-gray-50 min-h-screen w-screen font-sans antialiased text-gray-900 flex">
// // // //       <Sidebar currentView={ngoDashboardView} onClick={setNgoDashboardView} />
// // // //       <div className="flex-1">
// // // //         {(() => {
// // // //           switch (ngoDashboardView) {
// // // //             case 'dashboard':
// // // //               return <NgoDashboardPage setNgoDashboardView={setNgoDashboardView} />;
// // // //             case 'leaderboard':
// // // //               return <NgoLeaderboardPage leaderboardData={leaderboardData} />;
// // // //             case 'available-resources':
// // // //               return <AvailableResourcesPage setNgoDashboardView={setNgoDashboardView} />;
// // // //             case 'requests':
// // // //               return <RequestsPage allRequests={allRequests} />;
// // // //             case 'profile':
// // // //               return <NgoProfilePage />;
// // // //             default:
// // // //               return null;
// // // //           }
// // // //         })()}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };
  
// // // // const DonorApp = ({ setCurrentView }) => {
// // // //   const [donorDashboardView, setDonorDashboardView] = useState('dashboard');
// // // //   const Navbar = () => (
// // // //     <nav className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 shadow-sm rounded-b-xl">
// // // //       <div className="container mx-auto flex flex-wrap justify-between items-center">
// // // //         <div className="flex items-center space-x-2">
// // // //           <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
// // // //             <circle cx="20" cy="20" r="20" fill="#4f46e5" />
// // // //             <path d="M10 20L15 25L30 10L25 15L10 20Z" fill="#ffffff" />
// // // //           </svg>
// // // //           <span className="text-xl font-bold text-gray-800">Collab for Good</span>
// // // //         </div>
// // // //         <div className="flex items-center space-x-2">
// // // //           <button className="p-3 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors duration-200">
// // // //             <LucideFilter size={20} />
// // // //           </button>
// // // //           <div className="relative w-full sm:w-64">
// // // //             <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
// // // //             <input
// // // //               type="text"
// // // //               placeholder="Search NGOs..."
// // // //               className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// // // //             />
// // // //           </div>
// // // //         </div>
// // // //         <div className="flex space-x-4 mt-4 sm:mt-0">
// // // //           <button
// // // //             onClick={() => setDonorDashboardView('dashboard')}
// // // //             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${donorDashboardView === 'dashboard' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
// // // //           >
// // // //             <LucideLayoutDashboard size={18} />
// // // //             <span className="font-medium">Dashboard</span>
// // // //           </button>
// // // //           <button
// // // //             onClick={() => setDonorDashboardView('favorites')}
// // // //             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${donorDashboardView === 'favorites' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
// // // //           >
// // // //             <LucideStar size={18} />
// // // //             <span className="font-medium">Favorites</span>
// // // //           </button>
// // // //           <button
// // // //             onClick={() => setDonorDashboardView('leaderboard')}
// // // //             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${donorDashboardView === 'leaderboard' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
// // // //           >
// // // //             <LucideTrophy size={18} />
// // // //             <span className="font-medium">Leaderboard</span>
// // // //           </button>
// // // //           <button
// // // //             onClick={() => setDonorDashboardView('profile')}
// // // //             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${donorDashboardView === 'profile' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
// // // //           >
// // // //             <LucideUser size={18} />
// // // //             <span className="font-medium">Profile</span>
// // // //           </button>
// // // //         </div>
// // // //       </div>
// // // //     </nav>
// // // //   );

// // // //   return (
// // // //     <div className="bg-gray-50 min-h-screen w-screen font-sans antialiased text-gray-900">
// // // //       <Navbar />
// // // //       <div className="container mx-auto">
// // // //         {(() => {
// // // //           switch (donorDashboardView) {
// // // //             case 'dashboard':
// // // //               return <DonorDashboardPage ngosForDonor={ngosForDonor} />;
// // // //             case 'favorites':
// // // //               return <DonorFavoritesPage ngosForDonor={ngosForDonor} />;
// // // //             case 'leaderboard':
// // // //               return <DonorLeaderboardPage leaderboardData={leaderboardData} />;
// // // //             case 'profile':
// // // //               return <DonorProfilePage donorData={donorData} donationHistory={donationHistory} />;
// // // //             default:
// // // //               return null;
// // // //           }
// // // //         })()}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };


// // // // // --- Main App Component ---
// // // // export default function App() {
// // // //   const [currentView, setCurrentView] = useState('ngo-dashboard');

// // // //   // --- Main App Rendering Logic ---
// // // //   const renderApp = () => {
// // // //     switch (currentView) {
// // // //       case 'ngo-dashboard':
// // // //         return <NgoApp setCurrentView={setCurrentView} />;
// // // //       case 'donor-dashboard':
// // // //         return <DonorApp setCurrentView={setCurrentView} />;
// // // //       default:
// // // //         return <NgoApp setCurrentView={setCurrentView} />;
// // // //     }
// // // //   };

// // // //   return renderApp();
// // // // // 



// // // import { useState, useEffect, useRef } from 'react';
// // // import {
// // //   LucideTrophy,
// // //   LucideStar,
// // //   LucideSearch,
// // //   LucideFilter,
// // //   LucideGlobe,
// // //   LucideBadgeDollarSign,
// // //   LucideUser,
// // //   LucideBuilding,
// // //   LucideX,
// // //   LucideLoader2,
// // // } from 'lucide-react';

// // // // Main App component for the Collab for Good platform
// // // export default function App() {
// // //   const [searchTerm, setSearchTerm] = useState('');
// // //   const [isModalOpen, setIsModalOpen] = useState(false);
// // //   const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
// // //   const [selectedNgoName, setSelectedNgoName] = useState('');
// // //   const [activeSection, setActiveSection] = useState('explore');
// // //   const [filterOptions, setFilterOptions] = useState({
// // //     showFavorites: false,
// // //     minCredits: 0,
// // //     name: '',
// // //     resources: [],
// // //     id: '',
// // //   });

// // //   // Initial data is now managed locally in the component's state, with added resource types
// // //   const [ngosData, setNgosData] = useState([
// // //     { id: '1', name: 'Global Aid Alliance', website: 'https://globalaid.org', credits: 25000, isFavorite: false, resources: ['Education', 'Health'] },
// // //     { id: '2', name: 'Unity Foundation', website: 'https://unityfoundation.org', credits: 18750, isFavorite: false, resources: ['Poverty', 'Community'] },
// // //     { id: '3', name: 'Community Care Network', website: 'https://communitycare.org', credits: 15400, isFavorite: false, resources: ['Health', 'Community'] },
// // //     { id: '4', name: 'Hope & Humanity', website: 'https://hopehumanity.org', credits: 12100, isFavorite: false, resources: ['Poverty', 'Education'] },
// // //     { id: '5', name: 'Eco Warriors', website: 'https://ecowarriors.org', credits: 9800, isFavorite: false, resources: ['Environment'] },
// // //     { id: '6', name: 'Future Forward', website: 'https://futureforward.org', credits: 7500, isFavorite: false, resources: ['Education', 'Technology'] },
// // //     { id: '7', name: 'Healthy Hearts', website: 'https://healthyhearts.org', credits: 5200, isFavorite: false, resources: ['Health'] },
// // //   ]);

// // //   const [leaderboardData, setLeaderboardData] = useState({
// // //     topDonors: [
// // //       { id: 1, name: 'John Smith', donations: 5000 },
// // //       { id: 2, name: 'Jane Doe', donations: 3200 },
// // //       { id: 3, name: 'Alex Johnson', donations: 1800 },
// // //       { id: 4, name: 'Maria Garcia', donations: 1500 },
// // //       { id: 5, name: 'David Wilson', donations: 1200 },
// // //     ],
// // //   });

// // //   // Refs for scrolling to different sections
// // //   const dashboardRef = useRef(null);
// // //   const favoritesRef = useRef(null);
// // //   const leaderboardRef = useRef(null);

// // //   // --- Scroll-based active section tracking ---
// // //   useEffect(() => {
// // //     const handleScroll = () => {
// // //       const sections = [
// // //         { name: 'explore', ref: dashboardRef },
// // //         { name: 'favorites', ref: favoritesRef },
// // //         { name: 'leaderboard', ref: leaderboardRef },
// // //       ];

// // //       const offset = 100; // Offset to activate the button a little before the section hits the top
// // //       const currentScrollPos = window.scrollY;

// // //       for (const section of sections) {
// // //         if (section.ref.current) {
// // //           const rect = section.ref.current.getBoundingClientRect();
// // //           if (rect.top <= offset && rect.bottom >= offset) {
// // //             setActiveSection(section.name);
// // //             break;
// // //           }
// // //         }
// // //       }
// // //     };
    
// // //     // Add event listener on mount
// // //     window.addEventListener('scroll', handleScroll);
// // //     // Clean up event listener on unmount
// // //     return () => window.removeEventListener('scroll', handleScroll);
// // //   }, []);

// // //   // Function to smoothly scroll to a section
// // //   const scrollToSection = (ref, sectionName) => {
// // //     if (ref.current) {
// // //       ref.current.scrollIntoView({ behavior: 'smooth' });
// // //     }
// // //   };

// // //   // Function to toggle a favorite state locally
// // //   const toggleFavorite = (id) => {
// // //     setNgosData(prevNgos => 
// // //       prevNgos.map(ngo => 
// // //         ngo.id === id ? { ...ngo, isFavorite: !ngo.isFavorite } : ngo
// // //       )
// // //     );
// // //   };

// // //   // Function to simulate a donation and update credits locally
// // //   const handleDonate = (ngoId, ngoName) => {
// // //     setNgosData(prevNgos =>
// // //       prevNgos.map(ngo =>
// // //         ngo.id === ngoId ? { ...ngo, credits: ngo.credits + 1000 } : ngo
// // //       )
// // //     );
// // //     setSelectedNgoName(ngoName);
// // //     setIsModalOpen(true);
// // //   };

// // //   // Function to apply filters
// // //   const handleFilterChange = (key, value) => {
// // //     setFilterOptions(prevOptions => {
// // //       // Handle resources filter as an array of selected values
// // //       if (key === 'resources') {
// // //         const newResources = prevOptions.resources.includes(value)
// // //           ? prevOptions.resources.filter(resource => resource !== value)
// // //           : [...prevOptions.resources, value];
// // //         return { ...prevOptions, resources: newResources };
// // //       }
// // //       return { ...prevOptions, [key]: value };
// // //     });
// // //   };

// // //   // Filtered list of NGOs based on all filter options
// // //   const sortedNgos = ngosData.sort((a, b) => b.credits - a.credits);
// // //   const filteredNgos = sortedNgos.filter(ngo => {
// // //     const matchesSearchTerm = ngo.name.toLowerCase().includes(searchTerm.toLowerCase());
// // //     const matchesFavorites = !filterOptions.showFavorites || ngo.isFavorite;
// // //     const matchesMinCredits = ngo.credits >= filterOptions.minCredits;
// // //     const matchesNameFilter = filterOptions.name === '' || ngo.name.toLowerCase().includes(filterOptions.name.toLowerCase());
// // //     const matchesIdFilter = filterOptions.id === '' || ngo.id === filterOptions.id;
    
// // //     const matchesResources = filterOptions.resources.length === 0 ||
// // //       filterOptions.resources.some(resource => ngo.resources.includes(resource));

// // //     return matchesSearchTerm && matchesFavorites && matchesMinCredits && matchesNameFilter && matchesIdFilter && matchesResources;
// // //   });

// // //   // Navbar component
// // //   const Navbar = () => (
// // //     <nav className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 shadow-sm rounded-b-xl">
// // //       <div className="container mx-auto flex flex-wrap justify-between items-center">
// // //         <div className="flex items-center space-x-2">
// // //           <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
// // //             <circle cx="20" cy="20" r="20" fill="#4f46e5" />
// // //             <path d="M10 20L15 25L30 10L25 15L10 20Z" fill="#ffffff" />
// // //           </svg>
// // //           <span className="text-xl font-bold text-gray-800">Collab for Good</span>
// // //         </div>

// // //         <div className="flex items-center space-x-2 mt-4 sm:mt-0">
// // //           <button
// // //             onClick={() => setIsFilterModalOpen(true)}
// // //             className="p-3 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors duration-200"
// // //           >
// // //             <LucideFilter size={20} />
// // //           </button>
// // //           <div className="relative w-full sm:w-64">
// // //             <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
// // //             <input
// // //               type="text"
// // //               placeholder="Search NGOs..."
// // //               value={searchTerm}
// // //               onChange={(e) => setSearchTerm(e.target.value)}
// // //               className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// // //             />
// // //           </div>
// // //         </div>

// // //         <div className="flex space-x-4 mt-4 sm:mt-0">
// // //           <button
// // //             onClick={() => scrollToSection(dashboardRef, 'explore')}
// // //             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'explore' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
// // //           >
// // //             <LucideBuilding size={18} />
// // //             <span className="font-medium">Explore</span>
// // //           </button>
// // //           <button
// // //             onClick={() => scrollToSection(favoritesRef, 'favorites')}
// // //             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'favorites' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
// // //           >
// // //             <LucideStar size={18} />
// // //             <span className="font-medium">Favorites</span>
// // //           </button>
// // //           <button
// // //             onClick={() => scrollToSection(leaderboardRef, 'leaderboard')}
// // //             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'leaderboard' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
// // //           >
// // //             <LucideTrophy size={18} />
// // //             <span className="font-medium">Leaderboard</span>
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </nav>
// // //   );

// // //   // Dashboard view component
// // //   const Dashboard = () => (
// // //     <div className="p-8">
// // //       <h2 className="text-3xl font-bold text-gray-800 mb-6">Explore NGOs</h2>
// // //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //         {filteredNgos.length > 0 ? (
// // //           filteredNgos.map(ngo => (
// // //             <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
// // //               <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
// // //                 {ngo.name.split(' ').map(n => n[0]).join('')}
// // //               </div>
// // //               <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
// // //               <div className="flex items-center space-x-1 text-yellow-600 mt-2">
// // //                 <LucideBadgeDollarSign size={16} />
// // //                 <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
// // //               </div>
// // //               <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
// // //                 <LucideGlobe size={18} />
// // //                 <span>Website</span>
// // //               </a>
// // //               <div className="flex items-center justify-between w-full mt-4 space-x-2">
// // //                 <button
// // //                   onClick={() => handleDonate(ngo.id, ngo.name)}
// // //                   className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// // //                 >
// // //                   Donate
// // //                 </button>
// // //                 <button
// // //                   onClick={() => toggleFavorite(ngo.id)}
// // //                   className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
// // //                 >
// // //                   <LucideStar size={20} fill={ngo.isFavorite ? 'currentColor' : 'none'} strokeWidth={ngo.isFavorite ? 0 : 2} />
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           ))
// // //         ) : (
// // //           <p className="text-gray-500 text-center col-span-full">No NGOs found matching your criteria.</p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );

// // //   // Leaderboard view component
// // //   const Leaderboard = () => (
// // //     <div className="p-8">
// // //       <h2 className="text-3xl font-bold text-gray-800 mb-6">Leaderboard</h2>
// // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// // //         <div className="bg-white rounded-2xl shadow-md p-6">
// // //           <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
// // //             <LucideBuilding size={20} className="text-purple-500" />
// // //             <span>Top NGOs by Credits</span>
// // //           </h3>
// // //           <ul className="divide-y divide-gray-200">
// // //             {ngosData.slice(0, 5).map((ngo, index) => (
// // //               <li key={ngo.id} className="py-4 flex items-center justify-between">
// // //                 <div className="flex items-center space-x-3">
// // //                   <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
// // //                   <span className="font-medium text-gray-800">{ngo.name}</span>
// // //                 </div>
// // //                 <span className="text-yellow-600 font-semibold flex items-center space-x-1">
// // //                   <LucideBadgeDollarSign size={16} />
// // //                   <span>{ngo.credits.toLocaleString()} credits</span>
// // //                 </span>
// // //               </li>
// // //             ))}
// // //           </ul>
// // //         </div>
// // //         <div className="bg-white rounded-2xl shadow-md p-6">
// // //           <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
// // //             <LucideUser size={20} className="text-blue-500" />
// // //             <span>Top Donors</span>
// // //           </h3>
// // //           <ul className="divide-y divide-gray-200">
// // //             {leaderboardData?.topDonors.map((donor, index) => (
// // //               <li key={donor.id} className="py-4 flex items-center justify-between">
// // //                 <div className="flex items-center space-x-3">
// // //                   <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
// // //                   <span className="font-medium text-gray-800">{donor.name}</span>
// // //                 </div>
// // //                 <span className="text-green-600 font-semibold">${donor.donations.toLocaleString()}</span>
// // //               </li>
// // //             ))}
// // //           </ul>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );

// // //   // Favorites view component
// // //   const Favorites = () => {
// // //     const favoriteNgos = filteredNgos.filter(ngo => ngo.isFavorite);
// // //     return (
// // //       <div className="p-8">
// // //         <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Favorite NGOs</h2>
// // //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //           {favoriteNgos.length > 0 ? (
// // //             favoriteNgos.map(ngo => (
// // //               <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
// // //                 <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
// // //                   {ngo.name.split(' ').map(n => n[0]).join('')}
// // //                 </div>
// // //                 <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
// // //                 <div className="flex items-center space-x-1 text-yellow-600 mt-2">
// // //                   <LucideBadgeDollarSign size={16} />
// // //                   <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
// // //                 </div>
// // //                 <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
// // //                   <LucideGlobe size={18} />
// // //                   <span>Website</span>
// // //                 </a>
// // //                 <div className="flex items-center justify-between w-full mt-4 space-x-2">
// // //                   <button
// // //                     onClick={() => handleDonate(ngo.id, ngo.name)}
// // //                     className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// // //                   >
// // //                     Donate
// // //                   </button>
// // //                   <button
// // //                     onClick={() => toggleFavorite(ngo.id)}
// // //                     className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
// // //                   >
// // //                     <LucideStar size={20} fill={'currentColor'} strokeWidth={0} />
// // //                   </button>
// // //                 </div>
// // //               </div>
// // //             ))
// // //           ) : (
// // //             <p className="text-gray-500 col-span-full text-center">You haven't favorited any NGOs yet.</p>
// // //           )}
// // //         </div>
// // //       </div>
// // //     );
// // //   };

// // //   // Modal component for donation
// // //   const DonationModal = ({ isOpen, onClose, ngoName }) => {
// // //     if (!isOpen) return null;

// // //     return (
// // //       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
// // //         <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto text-center">
// // //           <button
// // //             onClick={onClose}
// // //             className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
// // //           >
// // //             <LucideX size={24} />
// // //           </button>
// // //           <h3 className="text-2xl font-bold text-indigo-600 mb-4">Thank You!</h3>
// // //           <p className="text-gray-700 mb-6">
// // //             Your donation to <span className="font-semibold">{ngoName}</span> has been processed. Your support makes a difference!
// // //           </p>
// // //           <button
// // //             onClick={onClose}
// // //             className="w-full py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// // //           >
// // //             Awesome!
// // //           </button>
// // //         </div>
// // //       </div>
// // //     );
// // //   };

// // //   // Filter Modal component
// // //   const FilterModal = ({ isOpen, onClose, filterOptions, onFilterChange }) => {
// // //     if (!isOpen) return null;

// // //     const allResources = ['Education', 'Health', 'Poverty', 'Environment', 'Technology', 'Community'];

// // //     const handleClearFilters = () => {
// // //       onFilterChange('showFavorites', false);
// // //       onFilterChange('minCredits', 0);
// // //       onFilterChange('name', '');
// // //       onFilterChange('resources', []);
// // //       onFilterChange('id', '');
// // //     };

// // //     return (
// // //       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
// // //         <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto">
// // //           <button
// // //             onClick={onClose}
// // //             className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
// // //           >
// // //             <LucideX size={24} />
// // //           </button>
// // //           <h3 className="text-2xl font-bold text-gray-800 mb-6">Filter Options</h3>
          
// // //           <div className="space-y-4">
// // //             <div>
// // //               <label htmlFor="nameFilter" className="block text-gray-700 font-medium mb-2">Filter by Name</label>
// // //               <input
// // //                 type="text"
// // //                 id="nameFilter"
// // //                 value={filterOptions.name}
// // //                 onChange={(e) => onFilterChange('name', e.target.value)}
// // //                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// // //                 placeholder="e.g., Global Aid"
// // //               />
// // //             </div>
            
// // //             <div>
// // //               <label htmlFor="idFilter" className="block text-gray-700 font-medium mb-2">Filter by ID</label>
// // //               <input
// // //                 type="text"
// // //                 id="idFilter"
// // //                 value={filterOptions.id}
// // //                 onChange={(e) => onFilterChange('id', e.target.value)}
// // //                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// // //                 placeholder="e.g., 1, 2, 3"
// // //               />
// // //             </div>

// // //             <div>
// // //               <label className="block text-gray-700 font-medium mb-2">Filter by Resources</label>
// // //               <div className="flex flex-wrap gap-2">
// // //                 {allResources.map(resource => (
// // //                   <label key={resource} className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200 transition-colors">
// // //                     <input
// // //                       type="checkbox"
// // //                       checked={filterOptions.resources.includes(resource)}
// // //                       onChange={() => onFilterChange('resources', resource)}
// // //                       className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-indigo-500"
// // //                     />
// // //                     <span>{resource}</span>
// // //                   </label>
// // //                 ))}
// // //               </div>
// // //             </div>

// // //             <div className="flex items-center space-x-2">
// // //               <input
// // //                 type="checkbox"
// // //                 id="showFavorites"
// // //                 checked={filterOptions.showFavorites}
// // //                 onChange={(e) => onFilterChange('showFavorites', e.target.checked)}
// // //                 className="w-5 h-5 text-indigo-600 bg-gray-100 border-gray-300 rounded-md focus:ring-indigo-500"
// // //               />
// // //               <label htmlFor="showFavorites" className="text-gray-700 font-medium">Show Favorites Only</label>
// // //             </div>

// // //             <div>
// // //               <label htmlFor="minCredits" className="block text-gray-700 font-medium mb-2">Minimum Credits</label>
// // //               <input
// // //                 type="number"
// // //                 id="minCredits"
// // //                 value={filterOptions.minCredits}
// // //                 onChange={(e) => onFilterChange('minCredits', parseInt(e.target.value, 10) || 0)}
// // //                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// // //                 min="0"
// // //               />
// // //             </div>
// // //           </div>
          
// // //           <div className="flex justify-between mt-8 space-x-2">
// // //             <button
// // //               onClick={onClose}
// // //               className="flex-1 py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// // //             >
// // //               Apply
// // //             </button>
// // //             <button
// // //               onClick={handleClearFilters}
// // //               className="flex-1 py-3 px-4 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-colors duration-200"
// // //             >
// // //               Clear Filters
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   };
  
// // //   // Main return statement for the App component
// // //   return (
// // //     <div className="bg-gray-50 min-h-screen w-screen font-sans antialiased text-gray-900">
// // //       <Navbar />
// // //       <div className="container mx-auto">
// // //         <>
// // //           <div ref={dashboardRef}>
// // //             <Dashboard />
// // //           </div>
// // //           <div ref={favoritesRef}>
// // //             <Favorites />
// // //           </div>
// // //           <div ref={leaderboardRef}>
// // //             <Leaderboard />
// // //           </div>
// // //         </>
// // //       </div>

// // //       <DonationModal
// // //         isOpen={isModalOpen}
// // //         onClose={() => setIsModalOpen(false)}
// // //         ngoName={selectedNgoName}
// // //       />
      
// // //       <FilterModal
// // //         isOpen={isFilterModalOpen}
// // //         onClose={() => setIsFilterModalOpen(false)}
// // //         filterOptions={filterOptions}
// // //         onFilterChange={handleFilterChange}
// // //       />
// // //     </div>
// // //   );
// // // }



// // import { useState, useEffect, useRef } from 'react';
// // import {
// //   LucideTrophy,
// //   LucideStar,
// //   LucideSearch,
// //   LucideFilter,
// //   LucideGlobe,
// //   LucideBadgeDollarSign,
// //   LucideUser,
// //   LucideBuilding,
// //   LucideX,
// //   LucideLogOut,
// // } from 'lucide-react';

// // // Main App component for the Collab for Good platform
// // export default function App() {
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
// //   const [selectedNgoName, setSelectedNgoName] = useState('');
// //   const [activeSection, setActiveSection] = useState('explore');
// //   const [filterOptions, setFilterOptions] = useState({
// //     showFavorites: false,
// //     minCredits: 0,
// //     name: '',
// //     resources: [],
// //     id: '',
// //   });

// //   const initialNgos = [
// //     { id: '1', name: 'Global Aid Alliance', website: 'https://globalaid.org', credits: 25000, isFavorite: false, resources: ['Education', 'Health'] },
// //     { id: '2', name: 'Unity Foundation', website: 'https://unityfoundation.org', credits: 18750, isFavorite: false, resources: ['Poverty', 'Community'] },
// //     { id: '3', name: 'Community Care Network', website: 'https://communitycare.org', credits: 15400, isFavorite: false, resources: ['Health', 'Community'] },
// //     { id: '4', name: 'Hope & Humanity', website: 'https://hopehumanity.org', credits: 12100, isFavorite: false, resources: ['Poverty', 'Education'] },
// //     { id: '5', name: 'Eco Warriors', website: 'https://ecowarriors.org', credits: 9800, isFavorite: false, resources: ['Environment'] },
// //     { id: '6', name: 'Future Forward', website: 'https://futureforward.org', credits: 7500, isFavorite: false, resources: ['Education', 'Technology'] },
// //     { id: '7', name: 'Healthy Hearts', website: 'https://healthyhearts.org', credits: 5200, isFavorite: false, resources: ['Health'] },
// //   ];

// //   const [ngosData, setNgosData] = useState(initialNgos);
// //   const [leaderboardData, setLeaderboardData] = useState({
// //     topDonors: [
// //       { id: 1, name: 'John Smith', donations: 5000 },
// //       { id: 2, name: 'Jane Doe', donations: 3200 },
// //       { id: 3, name: 'Alex Johnson', donations: 1800 },
// //       { id: 4, name: 'Maria Garcia', donations: 1500 },
// //       { id: 5, name: 'David Wilson', donations: 1200 },
// //     ],
// //   });

// //   // Refs for scrolling to different sections
// //   const dashboardRef = useRef(null);
// //   const favoritesRef = useRef(null);
// //   const leaderboardRef = useRef(null);

// //   // --- Scroll-based active section tracking ---
// //   useEffect(() => {
// //     const handleScroll = () => {
// //       const sections = [
// //         { name: 'explore', ref: dashboardRef },
// //         { name: 'favorites', ref: favoritesRef },
// //         { name: 'leaderboard', ref: leaderboardRef },
// //       ];

// //       const offset = 100;
// //       const currentScrollPos = window.scrollY;

// //       for (const section of sections) {
// //         if (section.ref.current) {
// //           const rect = section.ref.current.getBoundingClientRect();
// //           if (rect.top <= offset && rect.bottom >= offset) {
// //             setActiveSection(section.name);
// //             break;
// //           }
// //         }
// //       }
// //     };
    
// //     window.addEventListener('scroll', handleScroll);
// //     return () => window.removeEventListener('scroll', handleScroll);
// //   }, []);

// //   const handleLogout = () => {
// //     setNgosData(initialNgos);
// //     setFilterOptions({
// //       showFavorites: false,
// //       minCredits: 0,
// //       name: '',
// //       resources: [],
// //       id: '',
// //     });
// //     setSearchTerm('');
// //     setActiveSection('explore');
// //     console.log("User logged out. All state reset.");
// //   };

// //   const scrollToSection = (ref, sectionName) => {
// //     if (ref.current) {
// //       ref.current.scrollIntoView({ behavior: 'smooth' });
// //     }
// //   };

// //   const toggleFavorite = (id) => {
// //     setNgosData(prevNgos => 
// //       prevNgos.map(ngo => 
// //         ngo.id === id ? { ...ngo, isFavorite: !ngo.isFavorite } : ngo
// //       )
// //     );
// //   };

// //   const handleDonate = (ngoId, ngoName) => {
// //     setNgosData(prevNgos =>
// //       prevNgos.map(ngo =>
// //         ngo.id === ngoId ? { ...ngo, credits: ngo.credits + 1000 } : ngo
// //       )
// //     );
// //     setSelectedNgoName(ngoName);
// //     setIsModalOpen(true);
// //   };

// //   const handleFilterChange = (key, value) => {
// //     setFilterOptions(prevOptions => {
// //       if (key === 'resources') {
// //         const newResources = prevOptions.resources.includes(value)
// //           ? prevOptions.resources.filter(resource => resource !== value)
// //           : [...prevOptions.resources, value];
// //         return { ...prevOptions, resources: newResources };
// //       }
// //       return { ...prevOptions, [key]: value };
// //     });
// //   };

// //   const handleClearFilters = () => {
// //     setFilterOptions({
// //       showFavorites: false,
// //       minCredits: 0,
// //       name: '',
// //       resources: [],
// //       id: '',
// //     });
// //     setSearchTerm('');
// //   };

// //   const sortedNgos = ngosData.sort((a, b) => b.credits - a.credits);
// //   const filteredNgos = sortedNgos.filter(ngo => {
// //     const matchesSearchTerm = ngo.name.toLowerCase().includes(searchTerm.toLowerCase());
// //     const matchesFavorites = !filterOptions.showFavorites || ngo.isFavorite;
// //     const matchesMinCredits = ngo.credits >= filterOptions.minCredits;
// //     const matchesNameFilter = filterOptions.name === '' || ngo.name.toLowerCase().includes(filterOptions.name.toLowerCase());
// //     const matchesIdFilter = filterOptions.id === '' || ngo.id === filterOptions.id;
    
// //     const matchesResources = filterOptions.resources.length === 0 ||
// //       filterOptions.resources.some(resource => ngo.resources.includes(resource));

// //     return matchesSearchTerm && matchesFavorites && matchesMinCredits && matchesNameFilter && matchesIdFilter && matchesResources;
// //   });

// //   const Navbar = () => (
// //     <nav className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 shadow-sm rounded-b-xl">
// //       <div className="container mx-auto flex flex-wrap justify-between items-center">
// //         <div className="flex items-center space-x-2">
// //           <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
// //             <circle cx="20" cy="20" r="20" fill="#4f46e5" />
// //             <path d="M10 20L15 25L30 10L25 15L10 20Z" fill="#ffffff" />
// //           </svg>
// //           <span className="text-xl font-bold text-gray-800">Collab for Good</span>
// //         </div>

// //         <div className="flex items-center space-x-2 mt-4 sm:mt-0">
// //           <button
// //             onClick={() => setIsFilterModalOpen(true)}
// //             className="p-3 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors duration-200"
// //           >
// //             <LucideFilter size={20} />
// //           </button>
// //           <div className="relative w-full sm:w-64">
// //             <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
// //             <input
// //               type="text"
// //               placeholder="Search NGOs..."
// //               value={searchTerm}
// //               onChange={(e) => setSearchTerm(e.target.value)}
// //               className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// //             />
// //           </div>
// //         </div>

// //         <div className="flex space-x-4 mt-4 sm:mt-0">
// //           <button
// //             onClick={() => scrollToSection(dashboardRef, 'explore')}
// //             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'explore' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
// //           >
// //             <LucideBuilding size={18} />
// //             <span className="font-medium">Explore</span>
// //           </button>
// //           <button
// //             onClick={() => scrollToSection(favoritesRef, 'favorites')}
// //             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'favorites' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
// //           >
// //             <LucideStar size={18} />
// //             <span className="font-medium">Favorites</span>
// //           </button>
// //           <button
// //             onClick={() => scrollToSection(leaderboardRef, 'leaderboard')}
// //             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'leaderboard' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
// //           >
// //             <LucideTrophy size={18} />
// //             <span className="font-medium">Leaderboard</span>
// //           </button>
// //           <button
// //             onClick={handleLogout}
// //             className="flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out text-red-600 hover:bg-red-100"
// //           >
// //             <LucideLogOut size={18} />
// //             <span className="font-medium">Logout</span>
// //           </button>
// //         </div>
// //       </div>
// //     </nav>
// //   );

// //   const Dashboard = () => (
// //     <div className="p-8">
// //       <h2 className="text-3xl font-bold text-gray-800 mb-6">Explore NGOs</h2>
// //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //         {filteredNgos.length > 0 ? (
// //           filteredNgos.map(ngo => (
// //             <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
// //               <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
// //                 {ngo.name.split(' ').map(n => n[0]).join('')}
// //               </div>
// //               <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
// //               <div className="flex items-center space-x-1 text-yellow-600 mt-2">
// //                 <LucideBadgeDollarSign size={16} />
// //                 <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
// //               </div>
// //               <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
// //                 <LucideGlobe size={18} />
// //                 <span>Website</span>
// //               </a>
// //               <div className="flex items-center justify-between w-full mt-4 space-x-2">
// //                 <button
// //                   onClick={() => handleDonate(ngo.id, ngo.name)}
// //                   className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// //                 >
// //                   Donate
// //                 </button>
// //                 <button
// //                   onClick={() => toggleFavorite(ngo.id)}
// //                   className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
// //                 >
// //                   <LucideStar size={20} fill={ngo.isFavorite ? 'currentColor' : 'none'} strokeWidth={ngo.isFavorite ? 0 : 2} />
// //                 </button>
// //               </div>
// //             </div>
// //           ))
// //         ) : (
// //           <p className="text-gray-500 text-center col-span-full">No NGOs found matching your criteria.</p>
// //         )}
// //       </div>
// //     </div>
// //   );

// //   const Leaderboard = () => (
// //     <div className="p-8">
// //       <h2 className="text-3xl font-bold text-gray-800 mb-6">Leaderboard</h2>
// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //         <div className="bg-white rounded-2xl shadow-md p-6">
// //           <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
// //             <LucideBuilding size={20} className="text-purple-500" />
// //             <span>Top NGOs by Credits</span>
// //           </h3>
// //           <ul className="divide-y divide-gray-200">
// //             {ngosData.slice(0, 5).map((ngo, index) => (
// //               <li key={ngo.id} className="py-4 flex items-center justify-between">
// //                 <div className="flex items-center space-x-3">
// //                   <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
// //                   <span className="font-medium text-gray-800">{ngo.name}</span>
// //                 </div>
// //                 <span className="text-yellow-600 font-semibold flex items-center space-x-1">
// //                   <LucideBadgeDollarSign size={16} />
// //                   <span>{ngo.credits.toLocaleString()} credits</span>
// //                 </span>
// //               </li>
// //             ))}
// //           </ul>
// //         </div>
// //         <div className="bg-white rounded-2xl shadow-md p-6">
// //           <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
// //             <LucideUser size={20} className="text-blue-500" />
// //             <span>Top Donors</span>
// //           </h3>
// //           <ul className="divide-y divide-gray-200">
// //             {leaderboardData?.topDonors.map((donor, index) => (
// //               <li key={donor.id} className="py-4 flex items-center justify-between">
// //                 <div className="flex items-center space-x-3">
// //                   <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
// //                   <span className="font-medium text-gray-800">{donor.name}</span>
// //                 </div>
// //                 <span className="text-green-600 font-semibold">${donor.donations.toLocaleString()}</span>
// //               </li>
// //             ))}
// //           </ul>
// //         </div>
// //       </div>
// //     </div>
// //   );

// //   const Favorites = () => {
// //     const favoriteNgos = filteredNgos.filter(ngo => ngo.isFavorite);
// //     return (
// //       <div className="p-8">
// //         <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Favorite NGOs</h2>
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {favoriteNgos.length > 0 ? (
// //             favoriteNgos.map(ngo => (
// //               <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
// //                 <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
// //                   {ngo.name.split(' ').map(n => n[0]).join('')}
// //                 </div>
// //                 <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
// //                 <div className="flex items-center space-x-1 text-yellow-600 mt-2">
// //                   <LucideBadgeDollarSign size={16} />
// //                   <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
// //                 </div>
// //                 <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
// //                   <LucideGlobe size={18} />
// //                   <span>Website</span>
// //                 </a>
// //                 <div className="flex items-center justify-between w-full mt-4 space-x-2">
// //                   <button
// //                     onClick={() => handleDonate(ngo.id, ngo.name)}
// //                     className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// //                   >
// //                     Donate
// //                   </button>
// //                   <button
// //                     onClick={() => toggleFavorite(ngo.id)}
// //                     className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
// //                   >
// //                     <LucideStar size={20} fill={'currentColor'} strokeWidth={0} />
// //                   </button>
// //                 </div>
// //               </div>
// //             ))
// //           ) : (
// //             <p className="text-gray-500 col-span-full text-center">You haven't favorited any NGOs yet.</p>
// //           )}
// //         </div>
// //       </div>
// //     );
// //   };

// //   const DonationModal = ({ isOpen, onClose, ngoName }) => {
// //     if (!isOpen) return null;

// //     return (
// //       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
// //         <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto text-center">
// //           <button
// //             onClick={onClose}
// //             className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
// //           >
// //             <LucideX size={24} />
// //           </button>
// //           <h3 className="text-2xl font-bold text-indigo-600 mb-4">Thank You!</h3>
// //           <p className="text-gray-700 mb-6">
// //             Your donation to <span className="font-semibold">{ngoName}</span> has been processed. Your support makes a difference!
// //           </p>
// //           <button
// //             onClick={onClose}
// //             className="w-full py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// //           >
// //             Awesome!
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   };

// //   const FilterModal = ({ isOpen, onClose, filterOptions, onFilterChange, handleClearFilters }) => {
// //     if (!isOpen) return null;

// //     const allResources = ['Education', 'Health', 'Poverty', 'Environment', 'Technology', 'Community'];

// //     return (
// //       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
// //         <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto">
// //           <button
// //             onClick={onClose}
// //             className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
// //           >
// //             <LucideX size={24} />
// //           </button>
// //           <h3 className="text-2xl font-bold text-gray-800 mb-6">Filter Options</h3>
          
// //           <div className="space-y-4">
// //             <div>
// //               <label htmlFor="nameFilter" className="block text-gray-700 font-medium mb-2">Filter by Name</label>
// //               <input
// //                 type="text"
// //                 id="nameFilter"
// //                 value={filterOptions.name}
// //                 onChange={(e) => onFilterChange('name', e.target.value)}
// //                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// //                 placeholder="e.g., Global Aid"
// //               />
// //             </div>
            
// //             <div>
// //               <label htmlFor="idFilter" className="block text-gray-700 font-medium mb-2">Filter by ID</label>
// //               <input
// //                 type="text"
// //                 id="idFilter"
// //                 value={filterOptions.id}
// //                 onChange={(e) => onFilterChange('id', e.target.value)}
// //                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// //                 placeholder="e.g., 1, 2, 3"
// //               />
// //             </div>

// //             <div>
// //               <label className="block text-gray-700 font-medium mb-2">Filter by Resources</label>
// //               <div className="flex flex-wrap gap-2">
// //                 {allResources.map(resource => (
// //                   <label key={resource} className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200 transition-colors">
// //                     <input
// //                       type="checkbox"
// //                       checked={filterOptions.resources.includes(resource)}
// //                       onChange={() => onFilterChange('resources', resource)}
// //                       className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-indigo-500"
// //                     />
// //                     <span>{resource}</span>
// //                   </label>
// //                 ))}
// //               </div>
// //             </div>

// //             <div className="flex items-center space-x-2">
// //               <input
// //                 type="checkbox"
// //                 id="showFavorites"
// //                 checked={filterOptions.showFavorites}
// //                 onChange={(e) => onFilterChange('showFavorites', e.target.checked)}
// //                 className="w-5 h-5 text-indigo-600 bg-gray-100 border-gray-300 rounded-md focus:ring-indigo-500"
// //               />
// //               <label htmlFor="showFavorites" className="text-gray-700 font-medium">Show Favorites Only</label>
// //             </div>

// //             <div>
// //               <label htmlFor="minCredits" className="block text-gray-700 font-medium mb-2">Minimum Credits</label>
// //               <input
// //                 type="number"
// //                 id="minCredits"
// //                 value={filterOptions.minCredits}
// //                 onChange={(e) => onFilterChange('minCredits', parseInt(e.target.value, 10) || 0)}
// //                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// //                 min="0"
// //               />
// //             </div>
// //           </div>
          
// //           <div className="flex justify-between mt-8 space-x-2">
// //             <button
// //               onClick={onClose}
// //               className="flex-1 py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// //             >
// //               Apply
// //             </button>
// //             <button
// //               onClick={handleClearFilters}
// //               className="flex-1 py-3 px-4 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-colors duration-200"
// //             >
// //               Clear Filters
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   };
  
// //   return (
// //     <div className="bg-gray-50 min-h-screen w-screen font-sans antialiased text-gray-900">
// //       <Navbar />
// //       <div className="container mx-auto">
// //         <>
// //           <div ref={dashboardRef}>
// //             <Dashboard />
// //           </div>
// //           <div ref={favoritesRef}>
// //             <Favorites />
// //           </div>
// //           <div ref={leaderboardRef}>
// //             <Leaderboard />
// //           </div>
// //         </>
// //       </div>

// //       <DonationModal
// //         isOpen={isModalOpen}
// //         onClose={() => setIsModalOpen(false)}
// //         ngoName={selectedNgoName}
// //       />
      
// //       <FilterModal
// //         isOpen={isFilterModalOpen}
// //         onClose={() => setIsFilterModalOpen(false)}
// //         filterOptions={filterOptions}
// //         onFilterChange={handleFilterChange}
// //         handleClearFilters={handleClearFilters}
// //       />
// //     </div>
// //   );
// // }

// // const Dashboard = ({
// //   ngos,
// //   favorites,
// //   toggleFavorite,
// //   handleDonation,
// // }) => (
// //   <div className="p-8">
// //     <h2 className="text-3xl font-bold text-gray-800 mb-6">Explore NGOs</h2>
// //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //       {ngos.length > 0 ? (
// //         ngos.map(ngo => (
// //           <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
// //             <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
// //               {ngo.name.split(' ').map(n => n[0]).join('')}
// //             </div>
// //             <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
// //             <div className="flex items-center space-x-1 text-yellow-600 mt-2">
// //               <LucideBadgeDollarSign size={16} />
// //               <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
// //             </div>
// //             <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
// //               <LucideGlobe size={18} />
// //               <span>Website</span>
// //             </a>
// //             <div className="flex items-center justify-between w-full mt-4 space-x-2">
// //               <button
// //                 onClick={() => handleDonate(ngo.id, ngo.name)}
// //                 className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// //               >
// //                 Donate
// //               </button>
// //               <button
// //                 onClick={() => toggleFavorite(ngo.id)}
// //                 className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
// //               >
// //                 <LucideStar size={20} fill={favorites.includes(ngo.id) ? 'currentColor' : 'none'} strokeWidth={favorites.includes(ngo.id) ? 0 : 2} />
// //               </button>
// //             </div>
// //           </div>
// //         ))
// //       ) : (
// //         <p className="text-gray-500 text-center col-span-full">No NGOs found matching your criteria.</p>
// //       )}
// //     </div>
// //   </div>
// // );

// // const Leaderboard = ({ ngos }) => (
// //   <div className="p-8">
// //     <h2 className="text-3xl font-bold text-gray-800 mb-6">Leaderboard</h2>
// //     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //       <div className="bg-white rounded-2xl shadow-md p-6">
// //         <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
// //           <LucideBuilding size={20} className="text-purple-500" />
// //           <span>Top NGOs by Credits</span>
// //         </h3>
// //         <ul className="divide-y divide-gray-200">
// //           {ngos.slice(0, 5).map((ngo, index) => (
// //             <li key={ngo.id} className="py-4 flex items-center justify-between">
// //               <div className="flex items-center space-x-3">
// //                 <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
// //                 <span className="font-medium text-gray-800">{ngo.name}</span>
// //               </div>
// //               <span className="text-yellow-600 font-semibold flex items-center space-x-1">
// //                 <LucideBadgeDollarSign size={16} />
// //                 <span>{ngo.credits.toLocaleString()} credits</span>
// //               </span>
// //             </li>
// //           ))}
// //         </ul>
// //       </div>
// //       <div className="bg-white rounded-2xl shadow-md p-6">
// //         <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
// //           <LucideUser size={20} className="text-blue-500" />
// //           <span>Top Donors</span>
// //         </h3>
// //         <ul className="divide-y divide-gray-200">
// //           {leaderboardData?.topDonors.map((donor, index) => (
// //             <li key={donor.id} className="py-4 flex items-center justify-between">
// //               <div className="flex items-center space-x-3">
// //                 <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
// //                 <span className="font-medium text-gray-800">{donor.name}</span>
// //               </div>
// //               <span className="text-green-600 font-semibold">${donor.donations.toLocaleString()}</span>
// //             </li>
// //           ))}
// //         </ul>
// //       </div>
// //     </div>
// //   </div>
// // );

// // const Favorites = ({ ngos, favorites, toggleFavorite, handleDonate }) => {
// //   const favoriteNgos = ngos.filter(ngo => favorites.includes(ngo.id));
// //   return (
// //     <div className="p-8">
// //       <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Favorite NGOs</h2>
// //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //         {favoriteNgos.length > 0 ? (
// //           favoriteNgos.map(ngo => (
// //             <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
// //               <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
// //                 {ngo.name.split(' ').map(n => n[0]).join('')}
// //               </div>
// //               <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
// //               <div className="flex items-center space-x-1 text-yellow-600 mt-2">
// //                 <LucideBadgeDollarSign size={16} />
// //                 <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
// //               </div>
// //               <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
// //                 <LucideGlobe size={18} />
// //                 <span>Website</span>
// //               </a>
// //               <div className="flex items-center justify-between w-full mt-4 space-x-2">
// //                 <button
// //                   onClick={() => handleDonate(ngo.id, ngo.name)}
// //                   className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// //                 >
// //                   Donate
// //                 </button>
// //                 <button
// //                   onClick={() => toggleFavorite(ngo.id)}
// //                   className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
// //                 >
// //                   <LucideStar size={20} fill={'currentColor'} strokeWidth={0} />
// //                 </button>
// //               </div>
// //             </div>
// //           ))
// //         ) : (
// //           <p className="text-gray-500 col-span-full text-center">You haven't favorited any NGOs yet.</p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // const DonationModal = ({ isOpen, onClose, ngoName }) => {
// //   if (!isOpen) return null;

// //   const [amount, setAmount] = useState(10);
  
// //   return (
// //     <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
// //       <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto text-center">
// //         <button
// //           onClick={onClose}
// //           className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
// //         >
// //           <LucideX size={24} />
// //         </button>
// //         <h3 className="text-2xl font-bold text-indigo-600 mb-4">Thank You!</h3>
// //         <p className="text-gray-700 mb-6">
// //           Your donation to <span className="font-semibold">{ngoName}</span> has been processed. Your support makes a difference!
// //         </p>
// //         <button
// //           onClick={onClose}
// //           className="w-full py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// //         >
// //           Awesome!
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // const FilterModal = ({ isOpen, onClose, filterOptions, onFilterChange, handleClearFilters }) => {
// //   if (!isOpen) return null;

// //   const allResources = ['Education', 'Health', 'Poverty', 'Environment', 'Technology', 'Community'];

// //   return (
// //     <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
// //       <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto">
// //         <button
// //           onClick={onClose}
// //           className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
// //         >
// //           <LucideX size={24} />
// //         </button>
// //         <h3 className="text-2xl font-bold text-gray-800 mb-6">Filter Options</h3>
        
// //         <div className="space-y-4">
// //           <div>
// //             <label htmlFor="nameFilter" className="block text-gray-700 font-medium mb-2">Filter by Name</label>
// //             <input
// //               type="text"
// //               id="nameFilter"
// //               value={filterOptions.name}
// //               onChange={(e) => onFilterChange('name', e.target.value)}
// //               className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// //               placeholder="e.g., Global Aid"
// //             />
// //           </div>
          
// //           <div>
// //             <label htmlFor="idFilter" className="block text-gray-700 font-medium mb-2">Filter by ID</label>
// //             <input
// //               type="text"
// //               id="idFilter"
// //               value={filterOptions.id}
// //               onChange={(e) => onFilterChange('id', e.target.value)}
// //               className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// //               placeholder="e.g., 1, 2, 3"
// //             />
// //           </div>

// //           <div>
// //             <label className="block text-gray-700 font-medium mb-2">Filter by Resources</label>
// //             <div className="flex flex-wrap gap-2">
// //               {allResources.map(resource => (
// //                 <label key={resource} className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200 transition-colors">
// //                   <input
// //                     type="checkbox"
// //                     checked={filterOptions.resources.includes(resource)}
// //                     onChange={() => onFilterChange('resources', resource)}
// //                     className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-indigo-500"
// //                   />
// //                   <span>{resource}</span>
// //                 </label>
// //               ))}
// //             </div>
// //           </div>

// //           <div className="flex items-center space-x-2">
// //             <input
// //               type="checkbox"
// //               id="showFavorites"
// //               checked={filterOptions.showFavorites}
// //               onChange={(e) => onFilterChange('showFavorites', e.target.checked)}
// //               className="w-5 h-5 text-indigo-600 bg-gray-100 border-gray-300 rounded-md focus:ring-indigo-500"
// //             />
// //             <label htmlFor="showFavorites" className="text-gray-700 font-medium">Show Favorites Only</label>
// //           </div>

// //           <div>
// //             <label htmlFor="minCredits" className="block text-gray-700 font-medium mb-2">Minimum Credits</label>
// //             <input
// //               type="number"
// //               id="minCredits"
// //               value={filterOptions.minCredits}
// //               onChange={(e) => onFilterChange('minCredits', parseInt(e.target.value, 10) || 0)}
// //               className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
// //               min="0"
// //             />
// //           </div>
// //         </div>
        
// //         <div className="flex justify-between mt-8 space-x-2">
// //           <button
// //             onClick={onClose}
// //             className="flex-1 py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
// //           >
// //             Apply
// //           </button>
// //           <button
// //             onClick={handleClearFilters}
// //             className="flex-1 py-3 px-4 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-colors duration-200"
// //           >
// //             Clear Filters
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };



// import { useState, useEffect, useRef } from 'react';
// import {
//   LucideTrophy,
//   LucideStar,
//   LucideSearch,
//   LucideFilter,
//   LucideGlobe,
//   LucideBadgeDollarSign,
//   LucideUser,
//   LucideBuilding,
//   LucideX,
//   LucideLoader2,
// } from 'lucide-react';

// // Main App component for the Collab for Good platform
// export default function App() {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
//   const [selectedNgoName, setSelectedNgoName] = useState('');
//   const [activeSection, setActiveSection] = useState('explore');
//   const [filterOptions, setFilterOptions] = useState({
//     showFavorites: false,
//     minCredits: 0,
//     name: '',
//     resources: [],
//     id: '',
//   });

//   // Initial data is now managed locally in the component's state, with added resource types
//   const [ngosData, setNgosData] = useState([
//     { id: '1', name: 'Global Aid Alliance', website: 'https://globalaid.org', credits: 25000, isFavorite: false, resources: ['Education', 'Health'] },
//     { id: '2', name: 'Unity Foundation', website: 'https://unityfoundation.org', credits: 18750, isFavorite: false, resources: ['Poverty', 'Community'] },
//     { id: '3', name: 'Community Care Network', website: 'https://communitycare.org', credits: 15400, isFavorite: false, resources: ['Health', 'Community'] },
//     { id: '4', name: 'Hope & Humanity', website: 'https://hopehumanity.org', credits: 12100, isFavorite: false, resources: ['Poverty', 'Education'] },
//     { id: '5', name: 'Eco Warriors', website: 'https://ecowarriors.org', credits: 9800, isFavorite: false, resources: ['Environment'] },
//     { id: '6', name: 'Future Forward', website: 'https://futureforward.org', credits: 7500, isFavorite: false, resources: ['Education', 'Technology'] },
//     { id: '7', name: 'Healthy Hearts', website: 'https://healthyhearts.org', credits: 5200, isFavorite: false, resources: ['Health'] },
//   ]);

//   const [leaderboardData, setLeaderboardData] = useState({
//     topDonors: [
//       { id: 1, name: 'John Smith', donations: 5000 },
//       { id: 2, name: 'Jane Doe', donations: 3200 },
//       { id: 3, name: 'Alex Johnson', donations: 1800 },
//       { id: 4, name: 'Maria Garcia', donations: 1500 },
//       { id: 5, name: 'David Wilson', donations: 1200 },
//     ],
//   });

//   // Refs for scrolling to different sections
//   const dashboardRef = useRef(null);
//   const favoritesRef = useRef(null);
//   const leaderboardRef = useRef(null);

//   // --- Scroll-based active section tracking ---
//   useEffect(() => {
//     const handleScroll = () => {
//       const sections = [
//         { name: 'explore', ref: dashboardRef },
//         { name: 'favorites', ref: favoritesRef },
//         { name: 'leaderboard', ref: leaderboardRef },
//       ];

//       const offset = 100; // Offset to activate the button a little before the section hits the top
//       const currentScrollPos = window.scrollY;

//       for (const section of sections) {
//         if (section.ref.current) {
//           const rect = section.ref.current.getBoundingClientRect();
//           if (rect.top <= offset && rect.bottom >= offset) {
//             setActiveSection(section.name);
//             break;
//           }
//         }
//       }
//     };
    
//     // Add event listener on mount
//     window.addEventListener('scroll', handleScroll);
//     // Clean up event listener on unmount
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Function to smoothly scroll to a section
//   const scrollToSection = (ref, sectionName) => {
//     if (ref.current) {
//       ref.current.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   // Function to toggle a favorite state locally
//   const toggleFavorite = (id) => {
//     setNgosData(prevNgos => 
//       prevNgos.map(ngo => 
//         ngo.id === id ? { ...ngo, isFavorite: !ngo.isFavorite } : ngo
//       )
//     );
//   };

//   // Function to simulate a donation and update credits locally
//   const handleDonate = (ngoId, ngoName) => {
//     setNgosData(prevNgos =>
//       prevNgos.map(ngo =>
//         ngo.id === ngoId ? { ...ngo, credits: ngo.credits + 1000 } : ngo
//       )
//     );
//     setSelectedNgoName(ngoName);
//     setIsModalOpen(true);
//   };

//   // Function to apply filters
//   const handleFilterChange = (key, value) => {
//     setFilterOptions(prevOptions => {
//       // Handle resources filter as an array of selected values
//       if (key === 'resources') {
//         const newResources = prevOptions.resources.includes(value)
//           ? prevOptions.resources.filter(resource => resource !== value)
//           : [...prevOptions.resources, value];
//         return { ...prevOptions, resources: newResources };
//       }
//       return { ...prevOptions, [key]: value };
//     });
//   };

//   // Filtered list of NGOs based on all filter options
//   const sortedNgos = ngosData.sort((a, b) => b.credits - a.credits);
//   const filteredNgos = sortedNgos.filter(ngo => {
//     const matchesSearchTerm = ngo.name.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesFavorites = !filterOptions.showFavorites || ngo.isFavorite;
//     const matchesMinCredits = ngo.credits >= filterOptions.minCredits;
//     const matchesNameFilter = filterOptions.name === '' || ngo.name.toLowerCase().includes(filterOptions.name.toLowerCase());
//     const matchesIdFilter = filterOptions.id === '' || ngo.id === filterOptions.id;
    
//     const matchesResources = filterOptions.resources.length === 0 ||
//       filterOptions.resources.some(resource => ngo.resources.includes(resource));

//     return matchesSearchTerm && matchesFavorites && matchesMinCredits && matchesNameFilter && matchesIdFilter && matchesResources;
//   });

//   // Navbar component
//   const Navbar = () => (
//     <nav className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 shadow-sm rounded-b-xl">
//       <div className="container mx-auto flex flex-wrap justify-between items-center">
//         <div className="flex items-center space-x-2">
//           <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
//             <circle cx="20" cy="20" r="20" fill="#4f46e5" />
//             <path d="M10 20L15 25L30 10L25 15L10 20Z" fill="#ffffff" />
//           </svg>
//           <span className="text-xl font-bold text-gray-800">Collab for Good</span>
//         </div>

//         <div className="flex items-center space-x-2 mt-4 sm:mt-0">
//           <button
//             onClick={() => setIsFilterModalOpen(true)}
//             className="p-3 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors duration-200"
//           >
//             <LucideFilter size={20} />
//           </button>
//           <div className="relative w-full sm:w-64">
//             <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
//             <input
//               type="text"
//               placeholder="Search NGOs..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>
//         </div>

//         <div className="flex space-x-4 mt-4 sm:mt-0">
//           <button
//             onClick={() => scrollToSection(dashboardRef, 'explore')}
//             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'explore' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
//           >
//             <LucideBuilding size={18} />
//             <span className="font-medium">Explore</span>
//           </button>
//           <button
//             onClick={() => scrollToSection(favoritesRef, 'favorites')}
//             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'favorites' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
//           >
//             <LucideStar size={18} />
//             <span className="font-medium">Favorites</span>
//           </button>
//           <button
//             onClick={() => scrollToSection(leaderboardRef, 'leaderboard')}
//             className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'leaderboard' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
//           >
//             <LucideTrophy size={18} />
//             <span className="font-medium">Leaderboard</span>
//           </button>
//         </div>
//       </div>
//     </nav>
//   );

//   // Dashboard view component
//   const Dashboard = () => (
//     <div className="p-8">
//       <h2 className="text-3xl font-bold text-gray-800 mb-6">Explore NGOs</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filteredNgos.length > 0 ? (
//           filteredNgos.map(ngo => (
//             <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
//               <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
//                 {ngo.name.split(' ').map(n => n[0]).join('')}
//               </div>
//               <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
//               <div className="flex items-center space-x-1 text-yellow-600 mt-2">
//                 <LucideBadgeDollarSign size={16} />
//                 <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
//               </div>
//               <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
//                 <LucideGlobe size={18} />
//                 <span>Website</span>
//               </a>
//               <div className="flex items-center justify-between w-full mt-4 space-x-2">
//                 <button
//                   onClick={() => handleDonate(ngo.id, ngo.name)}
//                   className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
//                 >
//                   Donate
//                 </button>
//                 <button
//                   onClick={() => toggleFavorite(ngo.id)}
//                   className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
//                 >
//                   <LucideStar size={20} fill={ngo.isFavorite ? 'currentColor' : 'none'} strokeWidth={ngo.isFavorite ? 0 : 2} />
//                 </button>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-gray-500 text-center col-span-full">No NGOs found matching your criteria.</p>
//         )}
//       </div>
//     </div>
//   );

//   // Leaderboard view component
//   const Leaderboard = () => (
//     <div className="p-8">
//       <h2 className="text-3xl font-bold text-gray-800 mb-6">Leaderboard</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="bg-white rounded-2xl shadow-md p-6">
//           <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
//             <LucideBuilding size={20} className="text-purple-500" />
//             <span>Top NGOs by Credits</span>
//           </h3>
//           <ul className="divide-y divide-gray-200">
//             {ngosData.slice(0, 5).map((ngo, index) => (
//               <li key={ngo.id} className="py-4 flex items-center justify-between">
//                 <div className="flex items-center space-x-3">
//                   <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
//                   <span className="font-medium text-gray-800">{ngo.name}</span>
//                 </div>
//                 <span className="text-yellow-600 font-semibold flex items-center space-x-1">
//                   <LucideBadgeDollarSign size={16} />
//                   <span>{ngo.credits.toLocaleString()} credits</span>
//                 </span>
//               </li>
//             ))}
//           </ul>
//         </div>
//         <div className="bg-white rounded-2xl shadow-md p-6">
//           <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
//             <LucideUser size={20} className="text-blue-500" />
//             <span>Top Donors</span>
//           </h3>
//           <ul className="divide-y divide-gray-200">
//             {leaderboardData?.topDonors.map((donor, index) => (
//               <li key={donor.id} className="py-4 flex items-center justify-between">
//                 <div className="flex items-center space-x-3">
//                   <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
//                   <span className="font-medium text-gray-800">{donor.name}</span>
//                 </div>
//                 <span className="text-green-600 font-semibold">${donor.donations.toLocaleString()}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );

//   // Favorites view component
//   const Favorites = () => {
//     const favoriteNgos = filteredNgos.filter(ngo => ngo.isFavorite);
//     return (
//       <div className="p-8">
//         <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Favorite NGOs</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {favoriteNgos.length > 0 ? (
//             favoriteNgos.map(ngo => (
//               <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
//                 <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
//                   {ngo.name.split(' ').map(n => n[0]).join('')}
//                 </div>
//                 <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
//                 <div className="flex items-center space-x-1 text-yellow-600 mt-2">
//                   <LucideBadgeDollarSign size={16} />
//                   <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
//                 </div>
//                 <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
//                   <LucideGlobe size={18} />
//                   <span>Website</span>
//                 </a>
//                 <div className="flex items-center justify-between w-full mt-4 space-x-2">
//                   <button
//                     onClick={() => handleDonate(ngo.id, ngo.name)}
//                     className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
//                   >
//                     Donate
//                   </button>
//                   <button
//                     onClick={() => toggleFavorite(ngo.id)}
//                     className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
//                   >
//                     <LucideStar size={20} fill={'currentColor'} strokeWidth={0} />
//                   </button>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p className="text-gray-500 col-span-full text-center">You haven't favorited any NGOs yet.</p>
//           )}
//         </div>
//       </div>
//     );
//   };

//   // Modal component for donation
//   const DonationModal = ({ isOpen, onClose, ngoName }) => {
//     if (!isOpen) return null;

//     return (
//       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
//         <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto text-center">
//           <button
//             onClick={onClose}
//             className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
//           >
//             <LucideX size={24} />
//           </button>
//           <h3 className="text-2xl font-bold text-indigo-600 mb-4">Thank You!</h3>
//           <p className="text-gray-700 mb-6">
//             Your donation to <span className="font-semibold">{ngoName}</span> has been processed. Your support makes a difference!
//           </p>
//           <button
//             onClick={onClose}
//             className="w-full py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
//           >
//             Awesome!
//           </button>
//         </div>
//       </div>
//     );
//   };

//   // Filter Modal component
//   const FilterModal = ({ isOpen, onClose, filterOptions, onFilterChange }) => {
//     if (!isOpen) return null;

//     const allResources = ['Education', 'Health', 'Poverty', 'Environment', 'Technology', 'Community'];

//     const handleClearFilters = () => {
//       onFilterChange('showFavorites', false);
//       onFilterChange('minCredits', 0);
//       onFilterChange('name', '');
//       onFilterChange('resources', []);
//       onFilterChange('id', '');
//     };

//     return (
//       <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
//         <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto">
//           <button
//             onClick={onClose}
//             className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
//           >
//             <LucideX size={24} />
//           </button>
//           <h3 className="text-2xl font-bold text-gray-800 mb-6">Filter Options</h3>
          
//           <div className="space-y-4">
//             <div>
//               <label htmlFor="nameFilter" className="block text-gray-700 font-medium mb-2">Filter by Name</label>
//               <input
//                 type="text"
//                 id="nameFilter"
//                 value={filterOptions.name}
//                 onChange={(e) => onFilterChange('name', e.target.value)}
//                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 placeholder="e.g., Global Aid"
//               />
//             </div>
            
//             <div>
//               <label htmlFor="idFilter" className="block text-gray-700 font-medium mb-2">Filter by ID</label>
//               <input
//                 type="text"
//                 id="idFilter"
//                 value={filterOptions.id}
//                 onChange={(e) => onFilterChange('id', e.target.value)}
//                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 placeholder="e.g., 1, 2, 3"
//               />
//             </div>

//             <div>
//               <label className="block text-gray-700 font-medium mb-2">Filter by Resources</label>
//               <div className="flex flex-wrap gap-2">
//                 {allResources.map(resource => (
//                   <label key={resource} className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200 transition-colors">
//                     <input
//                       type="checkbox"
//                       checked={filterOptions.resources.includes(resource)}
//                       onChange={() => onFilterChange('resources', resource)}
//                       className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-indigo-500"
//                     />
//                     <span>{resource}</span>
//                   </label>
//                 ))}
//               </div>
//             </div>

//             <div className="flex items-center space-x-2">
//               <input
//                 type="checkbox"
//                 id="showFavorites"
//                 checked={filterOptions.showFavorites}
//                 onChange={(e) => onFilterChange('showFavorites', e.target.checked)}
//                 className="w-5 h-5 text-indigo-600 bg-gray-100 border-gray-300 rounded-md focus:ring-indigo-500"
//               />
//               <label htmlFor="showFavorites" className="text-gray-700 font-medium">Show Favorites Only</label>
//             </div>

//             <div>
//               <label htmlFor="minCredits" className="block text-gray-700 font-medium mb-2">Minimum Credits</label>
//               <input
//                 type="number"
//                 id="minCredits"
//                 value={filterOptions.minCredits}
//                 onChange={(e) => onFilterChange('minCredits', parseInt(e.target.value, 10) || 0)}
//                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 min="0"
//               />
//             </div>
//           </div>
          
//           <div className="flex justify-between mt-8 space-x-2">
//             <button
//               onClick={onClose}
//               className="flex-1 py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
//             >
//               Apply
//             </button>
//             <button
//               onClick={handleClearFilters}
//               className="flex-1 py-3 px-4 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-colors duration-200"
//             >
//               Clear Filters
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };
  
//   // Main return statement for the App component
//   return (
//     <div className="bg-gray-50 min-h-screen w-screen font-sans antialiased text-gray-900">
//       <Navbar />
//       <div className="container mx-auto">
//         <>
//           <div ref={dashboardRef}>
//             <Dashboard />
//           </div>
//           <div ref={favoritesRef}>
//             <Favorites />
//           </div>
//           <div ref={leaderboardRef}>
//             <Leaderboard />
//           </div>
//         </>
//       </div>

//       <DonationModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         ngoName={selectedNgoName}
//       />
      
//       <FilterModal
//         isOpen={isFilterModalOpen}
//         onClose={() => setIsFilterModalOpen(false)}
//         filterOptions={filterOptions}
//         onFilterChange={handleFilterChange}
//       />
//     </div>
//   );
// }


import { useState, useEffect, useRef } from 'react';
import {
  LucideTrophy,
  LucideStar,
  LucideSearch,
  LucideFilter,
  LucideGlobe,
  LucideBadgeDollarSign,
  LucideUser,
  LucideBuilding,
  LucideX,
  LucideLogOut,
} from 'lucide-react';

// Main App component for the Collab for Good platform
export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [selectedNgoName, setSelectedNgoName] = useState('');
  const [activeSection, setActiveSection] = useState('explore');
  const [filterOptions, setFilterOptions] = useState({
    showFavorites: false,
    minCredits: 0,
    name: '',
    resources: [],
    id: '',
  });

  const initialNgos = [
    { id: '1', name: 'Global Aid Alliance', website: 'https://globalaid.org', credits: 25000, isFavorite: false, resources: ['Education', 'Health'] },
    { id: '2', name: 'Unity Foundation', website: 'https://unityfoundation.org', credits: 18750, isFavorite: false, resources: ['Poverty', 'Community'] },
    { id: '3', name: 'Community Care Network', website: 'https://communitycare.org', credits: 15400, isFavorite: false, resources: ['Health', 'Community'] },
    { id: '4', name: 'Hope & Humanity', website: 'https://hopehumanity.org', credits: 12100, isFavorite: false, resources: ['Poverty', 'Education'] },
    { id: '5', name: 'Eco Warriors', website: 'https://ecowarriors.org', credits: 9800, isFavorite: false, resources: ['Environment'] },
    { id: '6', name: 'Future Forward', website: 'https://futureforward.org', credits: 7500, isFavorite: false, resources: ['Education', 'Technology'] },
    { id: '7', name: 'Healthy Hearts', website: 'https://healthyhearts.org', credits: 5200, isFavorite: false, resources: ['Health'] },
  ];

  const [ngosData, setNgosData] = useState(initialNgos);
  const [leaderboardData, setLeaderboardData] = useState({
    topDonors: [
      { id: 1, name: 'John Smith', donations: 5000 },
      { id: 2, name: 'Jane Doe', donations: 3200 },
      { id: 3, name: 'Alex Johnson', donations: 1800 },
      { id: 4, name: 'Maria Garcia', donations: 1500 },
      { id: 5, name: 'David Wilson', donations: 1200 },
    ],
  });

  // Refs for scrolling to different sections
  const dashboardRef = useRef(null);
  const favoritesRef = useRef(null);
  const leaderboardRef = useRef(null);

  // --- Scroll-based active section tracking ---
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { name: 'explore', ref: dashboardRef },
        { name: 'favorites', ref: favoritesRef },
        { name: 'leaderboard', ref: leaderboardRef },
      ];

      const offset = 100;
      const currentScrollPos = window.scrollY;

      for (const section of sections) {
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom >= offset) {
            setActiveSection(section.name);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    setNgosData(initialNgos);
    setFilterOptions({
      showFavorites: false,
      minCredits: 0,
      name: '',
      resources: [],
      id: '',
    });
    setSearchTerm('');
    setActiveSection('explore');
    console.log("User logged out. All state reset.");
  };

  const scrollToSection = (ref, sectionName) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFavorite = (id) => {
    setNgosData(prevNgos => 
      prevNgos.map(ngo => 
        ngo.id === id ? { ...ngo, isFavorite: !ngo.isFavorite } : ngo
      )
    );
  };

  const handleDonate = (ngoId, ngoName) => {
    setNgosData(prevNgos =>
      prevNgos.map(ngo =>
        ngo.id === ngoId ? { ...ngo, credits: ngo.credits + 1000 } : ngo
      )
    );
    setSelectedNgoName(ngoName);
    setIsModalOpen(true);
  };

  const handleFilterChange = (key, value) => {
    setFilterOptions(prevOptions => {
      if (key === 'resources') {
        const newResources = prevOptions.resources.includes(value)
          ? prevOptions.resources.filter(resource => resource !== value)
          : [...prevOptions.resources, value];
        return { ...prevOptions, resources: newResources };
      }
      return { ...prevOptions, [key]: value };
    });
  };

  const handleClearFilters = () => {
    setFilterOptions({
      showFavorites: false,
      minCredits: 0,
      name: '',
      resources: [],
      id: '',
    });
    setSearchTerm('');
  };

  const sortedNgos = ngosData.sort((a, b) => b.credits - a.credits);
  const filteredNgos = sortedNgos.filter(ngo => {
    const matchesSearchTerm = ngo.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFavorites = !filterOptions.showFavorites || ngo.isFavorite;
    const matchesMinCredits = ngo.credits >= filterOptions.minCredits;
    const matchesNameFilter = filterOptions.name === '' || ngo.name.toLowerCase().includes(filterOptions.name.toLowerCase());
    const matchesIdFilter = filterOptions.id === '' || ngo.id === filterOptions.id;
    
    const matchesResources = filterOptions.resources.length === 0 ||
      filterOptions.resources.some(resource => ngo.resources.includes(resource));

    return matchesSearchTerm && matchesFavorites && matchesMinCredits && matchesNameFilter && matchesIdFilter && matchesResources;
  });

  const Navbar = () => (
    <nav className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 shadow-sm rounded-b-xl">
      <div className="container mx-auto flex flex-wrap justify-between items-center">
        <div className="flex items-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="20" fill="#4f46e5" />
            <path d="M10 20L15 25L30 10L25 15L10 20Z" fill="#ffffff" />
          </svg>
          <span className="text-xl font-bold text-gray-800">Collab for Good</span>
        </div>

        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <button
            onClick={() => setIsFilterModalOpen(true)}
            className="p-3 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors duration-200"
          >
            <LucideFilter size={20} />
          </button>
          <div className="relative w-full sm:w-64">
            <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search NGOs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="flex space-x-4 mt-4 sm:mt-0">
          <button
            onClick={() => scrollToSection(dashboardRef, 'explore')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'explore' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
          >
            <LucideBuilding size={18} />
            <span className="font-medium">Explore</span>
          </button>
          <button
            onClick={() => scrollToSection(favoritesRef, 'favorites')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'favorites' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
          >
            <LucideStar size={18} />
            <span className="font-medium">Favorites</span>
          </button>
          <button
            onClick={() => scrollToSection(leaderboardRef, 'leaderboard')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out ${activeSection === 'leaderboard' ? 'bg-indigo-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'}`}
          >
            <LucideTrophy size={18} />
            <span className="font-medium">Leaderboard</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ease-in-out text-red-600 hover:bg-red-100"
          >
            <LucideLogOut size={18} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );

  const Dashboard = () => (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Explore NGOs</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNgos.length > 0 ? (
          filteredNgos.map(ngo => (
            <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
                {ngo.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
              <div className="flex items-center space-x-1 text-yellow-600 mt-2">
                <LucideBadgeDollarSign size={16} />
                <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
              </div>
              <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
                <LucideGlobe size={18} />
                <span>Website</span>
              </a>
              <div className="flex items-center justify-between w-full mt-4 space-x-2">
                <button
                  onClick={() => handleDonate(ngo.id, ngo.name)}
                  className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
                >
                  Donate
                </button>
                <button
                  onClick={() => toggleFavorite(ngo.id)}
                  className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
                >
                  <LucideStar size={20} fill={ngo.isFavorite ? 'currentColor' : 'none'} strokeWidth={ngo.isFavorite ? 0 : 2} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">No NGOs found matching your criteria.</p>
        )}
      </div>
    </div>
  );

  const Leaderboard = () => (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Leaderboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
            <LucideBuilding size={20} className="text-purple-500" />
            <span>Top NGOs by Credits</span>
          </h3>
          <ul className="divide-y divide-gray-200">
            {ngosData.slice(0, 5).map((ngo, index) => (
              <li key={ngo.id} className="py-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
                  <span className="font-medium text-gray-800">{ngo.name}</span>
                </div>
                <span className="text-yellow-600 font-semibold flex items-center space-x-1">
                  <LucideBadgeDollarSign size={16} />
                  <span>{ngo.credits.toLocaleString()} credits</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
            <LucideUser size={20} className="text-blue-500" />
            <span>Top Donors</span>
          </h3>
          <ul className="divide-y divide-gray-200">
            {leaderboardData?.topDonors.map((donor, index) => (
              <li key={donor.id} className="py-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
                  <span className="font-medium text-gray-800">{donor.name}</span>
                </div>
                <span className="text-green-600 font-semibold">${donor.donations.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  const Favorites = () => {
    const favoriteNgos = filteredNgos.filter(ngo => ngo.isFavorite);
    return (
      <div className="p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Favorite NGOs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteNgos.length > 0 ? (
            favoriteNgos.map(ngo => (
              <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
                  {ngo.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
                <div className="flex items-center space-x-1 text-yellow-600 mt-2">
                  <LucideBadgeDollarSign size={16} />
                  <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
                </div>
                <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
                  <LucideGlobe size={18} />
                  <span>Website</span>
                </a>
                <div className="flex items-center justify-between w-full mt-4 space-x-2">
                  <button
                    onClick={() => handleDonate(ngo.id, ngo.name)}
                    className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
                  >
                    Donate
                  </button>
                  <button
                    onClick={() => toggleFavorite(ngo.id)}
                    className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
                  >
                    <LucideStar size={20} fill={'currentColor'} strokeWidth={0} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">You haven't favorited any NGOs yet.</p>
          )}
        </div>
      </div>
    );
  };

  const DonationModal = ({ isOpen, onClose, ngoName }) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
        <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto text-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <LucideX size={24} />
          </button>
          <h3 className="text-2xl font-bold text-indigo-600 mb-4">Thank You!</h3>
          <p className="text-gray-700 mb-6">
            Your donation to <span className="font-semibold">{ngoName}</span> has been processed. Your support makes a difference!
          </p>
          <button
            onClick={onClose}
            className="w-full py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
          >
            Awesome!
          </button>
        </div>
      </div>
    );
  };

  const FilterModal = ({ isOpen, onClose, filterOptions, onFilterChange, handleClearFilters }) => {
    if (!isOpen) return null;

    const allResources = ['Education', 'Health', 'Poverty', 'Environment', 'Technology', 'Community'];

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
        <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <LucideX size={24} />
          </button>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Filter Options</h3>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="nameFilter" className="block text-gray-700 font-medium mb-2">Filter by Name</label>
              <input
                type="text"
                id="nameFilter"
                value={filterOptions.name}
                onChange={(e) => onFilterChange('name', e.target.value)}
                className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g., Global Aid"
              />
            </div>
            
            <div>
              <label htmlFor="idFilter" className="block text-gray-700 font-medium mb-2">Filter by ID</label>
              <input
                type="text"
                id="idFilter"
                value={filterOptions.id}
                onChange={(e) => onFilterChange('id', e.target.value)}
                className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g., 1, 2, 3"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Filter by Resources</label>
              <div className="flex flex-wrap gap-2">
                {allResources.map(resource => (
                  <label key={resource} className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200 transition-colors">
                    <input
                      type="checkbox"
                      checked={filterOptions.resources.includes(resource)}
                      onChange={() => onFilterChange('resources', resource)}
                      className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-indigo-500"
                    />
                    <span>{resource}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="showFavorites"
                checked={filterOptions.showFavorites}
                onChange={(e) => onFilterChange('showFavorites', e.target.checked)}
                className="w-5 h-5 text-indigo-600 bg-gray-100 border-gray-300 rounded-md focus:ring-indigo-500"
              />
              <label htmlFor="showFavorites" className="text-gray-700 font-medium">Show Favorites Only</label>
            </div>

            <div>
              <label htmlFor="minCredits" className="block text-gray-700 font-medium mb-2">Minimum Credits</label>
              <input
                type="number"
                id="minCredits"
                value={filterOptions.minCredits}
                onChange={(e) => onFilterChange('minCredits', parseInt(e.target.value, 10) || 0)}
                className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                min="0"
              />
            </div>
          </div>
          
          <div className="flex justify-between mt-8 space-x-2">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
            >
              Apply
            </button>
            <button
              onClick={handleClearFilters}
              className="flex-1 py-3 px-4 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-colors duration-200"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="bg-gray-50 min-h-screen w-screen font-sans antialiased text-gray-900">
      <Navbar />
      <div className="container mx-auto">
        <>
          <div ref={dashboardRef}>
            <Dashboard />
          </div>
          <div ref={favoritesRef}>
            <Favorites />
          </div>
          <div ref={leaderboardRef}>
            <Leaderboard />
          </div>
        </>
      </div>

      <DonationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        ngoName={selectedNgoName}
      />
      
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        filterOptions={filterOptions}
        onFilterChange={handleFilterChange}
        handleClearFilters={handleClearFilters}
      />
    </div>
  );
}

const Dashboard = ({
  ngos,
  favorites,
  toggleFavorite,
  handleDonation,
}) => (
  <div className="p-8">
    <h2 className="text-3xl font-bold text-gray-800 mb-6">Explore NGOs</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {ngos.length > 0 ? (
        ngos.map(ngo => (
          <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
              {ngo.name.split(' ').map(n => n[0]).join('')}
            </div>
            <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
            <div className="flex items-center space-x-1 text-yellow-600 mt-2">
              <LucideBadgeDollarSign size={16} />
              <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
            </div>
            <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
              <LucideGlobe size={18} />
              <span>Website</span>
            </a>
            <div className="flex items-center justify-between w-full mt-4 space-x-2">
              <button
                onClick={() => handleDonate(ngo.id, ngo.name)}
                className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
              >
                Donate
              </button>
              <button
                onClick={() => toggleFavorite(ngo.id)}
                className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
              >
                <LucideStar size={20} fill={ngo.isFavorite ? 'currentColor' : 'none'} strokeWidth={ngo.isFavorite ? 0 : 2} />
              </button>
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-500 text-center col-span-full">No NGOs found matching your criteria.</p>
      )}
    </div>
  </div>
);

const Leaderboard = ({ ngos }) => (
  <div className="p-8">
    <h2 className="text-3xl font-bold text-gray-800 mb-6">Leaderboard</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
          <LucideBuilding size={20} className="text-purple-500" />
          <span>Top NGOs by Credits</span>
        </h3>
        <ul className="divide-y divide-gray-200">
          {ngos.slice(0, 5).map((ngo, index) => (
            <li key={ngo.id} className="py-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
                <span className="font-medium text-gray-800">{ngo.name}</span>
              </div>
              <span className="text-yellow-600 font-semibold flex items-center space-x-1">
                <LucideBadgeDollarSign size={16} />
                <span>{ngo.credits.toLocaleString()} credits</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
          <LucideUser size={20} className="text-blue-500" />
          <span>Top Donors</span>
        </h3>
        <ul className="divide-y divide-gray-200">
          {leaderboardData?.topDonors.map((donor, index) => (
            <li key={donor.id} className="py-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-lg font-bold text-gray-600 w-6 text-center">{index + 1}</span>
                <span className="font-medium text-gray-800">{donor.name}</span>
              </div>
              <span className="text-green-600 font-semibold">${donor.donations.toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const Favorites = ({ ngos, favorites, toggleFavorite, handleDonate }) => {
  const favoriteNgos = ngos.filter(ngo => ngo.isFavorite);
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Favorite NGOs</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favoriteNgos.length > 0 ? (
          favoriteNgos.map(ngo => (
            <div key={ngo.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mb-4">
                {ngo.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{ngo.name}</h3>
              <div className="flex items-center space-x-1 text-yellow-600 mt-2">
                <LucideBadgeDollarSign size={16} />
                <span className="font-medium">{ngo.credits.toLocaleString()} Credits</span>
              </div>
              <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors duration-200">
                <LucideGlobe size={18} />
                <span>Website</span>
              </a>
              <div className="flex items-center justify-between w-full mt-4 space-x-2">
                <button
                  onClick={() => handleDonate(ngo.id, ngo.name)}
                  className="flex-1 py-2 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
                >
                  Donate
                </button>
                <button
                  onClick={() => toggleFavorite(ngo.id)}
                  className="p-3 text-yellow-500 bg-yellow-100 rounded-full hover:bg-yellow-200 transition-colors duration-200"
                >
                  <LucideStar size={20} fill={'currentColor'} strokeWidth={0} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">You haven't favorited any NGOs yet.</p>
        )}
      </div>
    </div>
  );
};

const DonationModal = ({ isOpen, onClose, ngoName }) => {
  if (!isOpen) return null;

  const [amount, setAmount] = useState(10);
  
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
      <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <LucideX size={24} />
        </button>
        <h3 className="text-2xl font-bold text-indigo-600 mb-4">Thank You!</h3>
        <p className="text-gray-700 mb-6">
          Your donation to <span className="font-semibold">{ngoName}</span> has been processed. Your support makes a difference!
        </p>
        <button
          onClick={onClose}
          className="w-full py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
        >
          Awesome!
        </button>
      </div>
    </div>
  );
};

const FilterModal = ({ isOpen, onClose, filterOptions, onFilterChange, handleClearFilters }) => {
  if (!isOpen) return null;

  const allResources = ['Education', 'Health', 'Poverty', 'Environment', 'Technology', 'Community'];

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
      <div className="relative bg-white p-8 rounded-xl shadow-2xl max-w-sm mx-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <LucideX size={24} />
        </button>
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Filter Options</h3>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="nameFilter" className="block text-gray-700 font-medium mb-2">Filter by Name</label>
            <input
              type="text"
              id="nameFilter"
              value={filterOptions.name}
              onChange={(e) => onFilterChange('name', e.target.value)}
              className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g., Global Aid"
            />
          </div>
          
          <div>
            <label htmlFor="idFilter" className="block text-gray-700 font-medium mb-2">Filter by ID</label>
            <input
              type="text"
              id="idFilter"
              value={filterOptions.id}
              onChange={(e) => onFilterChange('id', e.target.value)}
              className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g., 1, 2, 3"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Filter by Resources</label>
            <div className="flex flex-wrap gap-2">
              {allResources.map(resource => (
                <label key={resource} className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200 transition-colors">
                  <input
                    type="checkbox"
                    checked={filterOptions.resources.includes(resource)}
                    onChange={() => onFilterChange('resources', resource)}
                    className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-indigo-500"
                  />
                  <span>{resource}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="showFavorites"
              checked={filterOptions.showFavorites}
              onChange={(e) => onFilterChange('showFavorites', e.target.checked)}
              className="w-5 h-5 text-indigo-600 bg-gray-100 border-gray-300 rounded-md focus:ring-indigo-500"
            />
            <label htmlFor="showFavorites" className="text-gray-700 font-medium">Show Favorites Only</label>
          </div>

          <div>
            <label htmlFor="minCredits" className="block text-gray-700 font-medium mb-2">Minimum Credits</label>
            <input
              type="number"
              id="minCredits"
              value={filterOptions.minCredits}
              onChange={(e) => onFilterChange('minCredits', parseInt(e.target.value, 10) || 0)}
              className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              min="0"
            />
          </div>
        </div>
        
        <div className="flex justify-between mt-8 space-x-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-200"
          >
            Apply
          </button>
          <button
            onClick={handleClearFilters}
            className="flex-1 py-3 px-4 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-colors duration-200"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
};
