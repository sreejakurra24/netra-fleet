import React from 'react'
import { useState } from 'react'

function Fleet({rovers}) {
     // Step 1: Store the search text
     const [searchText, setSearchText] = useState("");

     // Step 2: Filter the rover array
     const filteredRovers = rovers.filter((rover) => { 
         return rover.id
             .toLowerCase()
             .includes(searchText.toLowerCase());
 
     });

     
 
     return (
 
         <section className="panel" id="fleet">
 
             <div className="panel-title">
 
                 <div>
                     <h2>Fleet Management</h2>
                     <p>Campus rover information</p>
                 </div>
 
                 {/* Step 3: Search input */}
                 <input
                     type="search"
                     id="rover-search"
                     placeholder="Search rover..."
                     value={searchText}
                     onChange={(event) => setSearchText(event.target.value) }
                 />
 
             </div>
 
             {/* Step 4: Display filtered rovers */}
             <div className="table-container">
 
                 <table>
 
                     <thead>
                         <tr>
                             <th>Rover ID</th>
                             <th>Zone</th>
                             <th>Status</th>
                             <th>Battery</th>
                             <th>Temperature</th>
                         </tr>
                     </thead>
 
                     <tbody>
 
                         {filteredRovers.map((rover) => (
 
                             <tr key={rover.id}>
 
                                 <td>{rover.id}</td>
 
                                 <td>{rover.zone}</td>
 
                                 <td>{rover.status}</td>
 
                                 <td>
                                     {rover.battery.toFixed(4)}%
                                 </td>
                                 <td>
                                     {rover.temperature.toFixed(4)} °C
                                 </td>
 
                             </tr>
 
                         ))}
 
                         {filteredRovers.length === 0 && (
                             <tr>
                                 <td colSpan="4">
                                     No matching rover found.
                                 </td>
                             </tr>
                         )}
 
                     </tbody>
 
                 </table>
 
             </div>
 
         </section>
 
     );
 
}

export default Fleet
