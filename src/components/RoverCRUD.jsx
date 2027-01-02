
import { useState } from "react";

function RoverCRUD({ rovers, setRovers }) {

    const [roverId, setRoverId] = useState("");
    const [zone, setZone] = useState("");
    const [status, setStatus] = useState("Online");
    const [battery, setBattery] =useState("");
    const [temperature, setTemperature] = useState("");
    const [editId, setEditId] = useState(null);

    function resetForm()
    {
        setRoverId("");
        setZone("");
        setStatus("Online");
        setBattery("");
        setTemperature("");
        setEditId(null);
    }

    function readRover(rover)
    {
        setRoverId(rover.id);
        setZone(rover.zone);
        setStatus(rover.status);
        setBattery(rover.battery);
        setTemperature(rover.temperature);
        setEditId(rover.id);
    }

    function handleSubmit(event)
    {
        event.preventDefault();

        const batteryValue = Number(battery);
        const temperatureValue = Number(temperature);

        if(editId === null) // Create new Rover
        {
            if(rovers.some(rover=> rover.id === roverId.trim()))
                {
                    alert("Rover ID already Exists");
                    return;
                }
        
                const newRover = {
                    id : roverId.trim(),
                    zone : zone.trim(),
                    status : status,
                    battery : batteryValue,
                    temperature : temperatureValue,
                    sonar : 120,
                    speed : 0,
                    distance : 10
                };
        
                setRovers(perviousRovers => [...perviousRovers, newRover]);
                alert("Rover added Successfully");

        }
        //Update Rover
        else 
        {
            setRovers(perviousRovers => perviousRovers.map(rover =>
                rover.id === editId ? {
                    ...rover,
                    id : roverId.trim(),
                    zone : zone.trim(),
                    status : status,
                    battery : batteryValue,
                    temperature : temperatureValue
                }
                :
                rover
            ));

            alert("Rover Updated Successfully");
        }

        resetForm();        
    }

    function deleteRover(id)
    {
        const confirmDelete = window.confirm("Are you sure you want to delete" + id + "?");

        if(confirmDelete)
        {
            setRovers(perviousRovers => 
                perviousRovers.filter(rover => rover.id !== id)
            );

            if(editId === id)
            {
                resetForm();
            }
        }
    }

    

    return (
        <>
            <section className="panel" id="rover-crud">
                <div className="panel-title">
                    <div>
                        <h2>Rover Management - CRUD</h2>
                        <p>Add, View, Edit and Delete Rover details</p>
                    </div>                    
                </div>

                <form className="rover-form" onSubmit={handleSubmit}>
                    
                    <div className="form-group">
                        <label>Rover ID</label>
                        <input type="text" value={roverId} onChange={e=>setRoverId(e.target.value)}  disabled={editId!==null} placeholder="Enter Rover ID" required></input>
                    </div>

                    <div className="form-group">
                        <label>Campus Zone</label>
                        <input type="text" value={zone} onChange={e=>setZone(e.target.value)} placeholder="Enter Campus Zone" required></input>
                    </div>

                    <div className="form-group">
                        <label>Status</label>
                        <select value={status} onChange={e=>setStatus(e.target.value)}>
                            <option value="Online">Online</option>
                            <option value="Offline">Offline</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Battery(%)</label>
                        <input type="text" value={battery} onChange={e=>setBattery(e.target.value)} placeholder="Enter Rover Battery" required></input>
                    </div>

                    <div className="form-group">
                        <label>Temperature</label>
                        <input type="text" value={temperature} onChange={e=>setTemperature(e.target.value)} placeholder="Enter Rover Temperature" required></input>
                    </div>

                    <div className="form-buttons">
                        <button type="submit">{editId===null? "Add Rover" : "Update Rover"}</button>
                        <button type="button"  onClick={resetForm}>Clear</button>
                    </div>


                </form>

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
                            {rovers.map(rover=>(
                                <tr key={rover.id}>
                                    <td>{rover.id}</td>
                                    <td>{rover.zone}</td>
                                    <td>{rover.status}</td>
                                    <td>{rover.battery}</td>
                                    <td>{rover.temperature}</td>
                                    <td>
                                        <button type="button" onClick={()=>readRover(rover)}>Edit</button>
                                        <button type="button" onClick={()=> deleteRover(rover.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </section>
        
        
        </>

    );

}

export default RoverCRUD;
