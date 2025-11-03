import React, { useEffect, useState } from 'react';
import GpuAPI from '../apis/GpuAPI';
import CpuAPI from '../apis/CpuAPI';
import RamAPI from '../apis/RamAPI';
import CpuForm from '../components/CpuForm';
import GpuForm from '../components/GpuForm';
import RamForm from '../components/RamForm';
import HardwareList from '../components/HardwareList';
import {toast} from 'react-toastify';
import HardwareDetails from '../components/HardwareDetails';
function Hardware() {
  const [cpu, setCpu] = useState({ model: '', manufacturer: '', cores: '', clockSpeed: '', turboSpeed: '' });
  const [gpu, setGpu] = useState({ model: '', manufacturer: '', ram: '', clockSpeed: '', turboSpeed: ''});
  const [ram, setRam] = useState({ model: '', type: "", manufacturer: '', ram: "", memorySpeed: "", timings: "", channels: ""});

  const [gpus, setGpus] = useState([]);
  const [cpus, setCpus] = useState([]);
  const [rams, setRams] = useState([]);

  const [filterCpu, setFilterCpu] = useState(''); 
  const [filterGpu, setFilterGpu] = useState(''); 
  const [filterRam, setFilterRam] = useState("");

  const [selectedItem, setSelectedItem] = useState(null);
  const [isItemOpen, setIsItemOpen] = useState(false);

  const [showCpuForm, setShowCpuForm] = useState(false);
  const [showGpuForm, setShowGpuForm] = useState(false);
  const [showRamForm, setShowRamForm] = useState(false);

    useEffect(() => {
    getGpuList();
    getCpuList();
    getRamList();

  }, []);
 

  const getGpuList = async () => {
    GpuAPI.getGPUs()
    .then(gpus => setGpus(gpus))
      .catch(error => console.error('Error fetching GPUs:', error));
  };

  const getCpuList = async () => {
    CpuAPI.getCPUs()
    .then(cpus => {if (Array.isArray(cpus)) { setCpus(cpus); } else { setCpus([]); console.error("Fetched cpus is not an array");}})
      .catch(error => console.error(error));
};

const getRamList = async () => {
  RamAPI.getRAMs()
    .then(rams => {if (Array.isArray(rams)) { setRams(rams); } else { setRams([]); console.error("Fetched rams is not an array");}})
    .catch((error) => console.error(error));
};

  const handleCpuChange = (e) => {
    const { name, value } = e.target;
    setCpu(prevState => ({ ...prevState, [name]: value }));
  };

  const handleGpuChange = (e) => {
    const { name, value } = e.target;
    setGpu(prevState => ({ ...prevState, [name]: value }));
  };

  const handleRamChange = (e) => {
    const { name, value } = e.target;
    setRam(prevState => ({ ...prevState, [name]: value }));
  };
  
  const handleGpuSubmit = (e) => {
    e.preventDefault();

    GpuAPI.createGPU(gpu)
    .then(data => {
      toast.success("GPU was created")
      setGpu({ model: '', manufacturer: '', ram: '', clockSpeed: '', turboSpeed: '' });

      return GpuAPI.getGPUs();
    })
      .then(data => setGpus(data))      
      .catch(error => {
        toast.warning('Error adding GPU');
        console.log(error);
      });
  };

  const handleCpuSubmit = (e) => {
    e.preventDefault();

    CpuAPI.createCPU(cpu)
    .then(data => {
      toast.success("CPU was created")
      setCpu({model: '', manufacturer: '', cores: '', clockSpeed: '', turboSpeed: ''});

      return CpuAPI.getCPUs();
    })
      .then(data => setCpus(data))      
      .catch(error => {
        toast.warning('Error adding CPU');
      });
  };

  const handleRamSubmit = () => {
    
    RamAPI.createRAM(ram)
      .then(() => {
        toast.success("RAM was created");
        setRam({ model: '', type: "", manufacturer: '', ram: "", memorySpeed: "", timings: "", channels: ""});
        return RamAPI.getRAMs();
      })
      .then((data) => setRams(data))
      .catch(() => toast.warning("Error adding RAM"));
  };

  const handleHardwareUpdate = (hardwareData,hardwareType) => {
  
    let apiCall;
    let toastMessage;
    console.log("type", hardwareType);

    switch (hardwareType) {
      case 'RAM':
        apiCall = RamAPI.updateRAM(hardwareData.id,hardwareData);
        toastMessage = "RAM was updated";
        break;
      case 'GPU':
        apiCall = GpuAPI.updateGPU(hardwareData.id, hardwareData);
        toastMessage = "GPU was updated";
        break;
      case 'CPU':
        apiCall = CpuAPI.updateCPU(hardwareData.id,hardwareData);
        toastMessage = "CPU was updated";
        break;
      default:
        toast.warning("Invalid hardware type");
        return;
    }
  
    apiCall
    .then(() => {
      toast.success(toastMessage);
      return hardwareType === 'RAM' ? RamAPI.getRAMs() : hardwareType === 'GPU' ? GpuAPI.getGPUs() : CpuAPI.getCPUs();
    })
    .then((data) => {
      if (hardwareType === 'RAM') {
        setRams(data);
      } else if (hardwareType === 'GPU') {
        setGpus(data);
      } else if (hardwareType === 'CPU') {
        setCpus(data);
      }
    })
    .catch(()  => toast.warning(`Error updating ${hardwareType}`));
  };
  
  const handleDeleteGpu = (id) => {
    GpuAPI.deleteGPU(id)
      .then(response => {
          toast.success(`GPU was deleted.`);
          setGpus(gpus.filter(gpu => gpu.id !== id));
      })
      .catch(error => {
        toast.warning('Error deleting GPU');
      });
  };

  const handleDeleteCpu = (id) => {
    CpuAPI.deleteCPU(id)
      .then(response => {
        toast.success(`CPU was deleted.`);
          setCpus(cpus.filter(cpu => cpu.id !== id));
      })
      .catch(error => {
        toast.warning('Error deleting CPU');
      });
  };

  const handleDeleteRam = (id) => {
    RamAPI.deleteRAM(id)
      .then(() => {
        toast.success("RAM was deleted.");
        setRams((prev) => prev.filter((ram) => ram.id !== id));
      })
      .catch(() => toast.warning("Error deleting RAM"));
  };

  const filteredGpus = Array.isArray(gpus)
  ? gpus.filter(gpu =>
      gpu.model?.toLowerCase().includes(filterGpu.toLowerCase())
    )
  : [];

  const filteredCpus = Array.isArray(cpus)
  ? cpus.filter(cpu =>
      cpu.model?.toLowerCase().includes(filterCpu.toLowerCase())
    )
  : [];

  const filteredRams = Array.isArray(rams)
  ? rams.filter(ram =>
      ram.model?.toLowerCase().includes(filterCpu.toLowerCase())
    )
  : [];

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setIsItemOpen(true);
  };

  const closeItem = () => {
    setIsItemOpen(false);
    setSelectedItem(null);
  };

  const toggleCpuForm = () => setShowCpuForm(prev => !prev);
  const toggleGpuForm = () => setShowGpuForm(prev => !prev);
  const toggleRamForm = () => setShowRamForm(prev => !prev);

  return (
    <div style={{ display: 'flex', justifyContent: 'center',  alignItems: 'center', padding: '20px', width: "70vw" }}>
        <div className= "center-content" style={{ display: 'flex', justifyContent: 'space-between', width: '80%' }}>
      <div style={{ flex: 1, marginRight: '40px' }}>
          <button onClick={toggleCpuForm} style={{marginBottom: "20px"}}>Add CPU</button>
          {showCpuForm && <CpuForm cpu={cpu} handleCpuChange={handleCpuChange} handleCpuSubmit={handleCpuSubmit} />}

          <button onClick={toggleGpuForm} style={{marginBottom: "20px"}}>Add GPU</button>
          {showGpuForm && <GpuForm gpu={gpu} handleGpuChange={handleGpuChange} handleGpuSubmit={handleGpuSubmit} />}

          <button onClick={toggleRamForm} style={{marginBottom: "20px"}}>Add RAM</button>
          {showRamForm && <RamForm ram={ram} handleRamChange={handleRamChange} handleRamSubmit={handleRamSubmit} />}
      </div>
      <div style={{ flex: 1 }}>
        <HardwareList
          items={cpus}
          filterValue={filterCpu}
          setFilterValue={setFilterCpu}
          handleDelete={handleDeleteCpu}
          type="CPU"
          onItemClick={handleItemClick}
        />
        <HardwareList
          items={gpus}
          filterValue={filterGpu}
          setFilterValue={setFilterGpu}
          handleDelete={handleDeleteGpu}
          type="GPU"
          onItemClick={handleItemClick}
        />
        <HardwareList
          items={rams}
          filterValue={filterRam}
          setFilterValue={setFilterRam}
          handleDelete={handleDeleteRam}
          type="RAM"
          onItemClick={handleItemClick}
        />
      </div>
      <HardwareDetails
        isOpen={isItemOpen}
        item={selectedItem}
        onClose={closeItem}
        onUpdate={handleHardwareUpdate}
      />
      </div>
    </div>
  );
}

export default Hardware;