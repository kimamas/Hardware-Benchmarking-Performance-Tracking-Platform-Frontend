import React, { useState, useEffect } from "react";
import CpuAPI from "../apis/CpuAPI";
import GpuAPI from "../apis/GpuAPI";
import RamAPI from "../apis/RamAPI";
import Select from "react-select";
import SystemConfigurationAPI from "../apis/SystemConfigurationAPI";
import { toast } from "react-toastify";

const SystemConfiguration = ({ userId, onClose, onSave }) => {
  const [hardwareOptions, setHardwareOptions] = useState({
    cpus: [],
    gpus: [],
    rams: [],
  });

  const [selectedCpu, setSelectedCpu] = useState(null);
  const [selectedGpu, setSelectedGpu] = useState(null);
  const [selectedRam, setSelectedRam] = useState(null);

  useEffect(() => {
    (async () => {
        const options = await fetchHardwareOptions();
        fetchConfiguration(options);
      })();
    }, []);

  const mapHardwareOptions = (options) =>
    options.map((hardware) => ({
      value: hardware,
      label: `${hardware.model}`
    }));

    const fetchConfiguration  = async (hardwareOptions) =>{
    try {
      const configurationResponse = await SystemConfigurationAPI.getConfiguration(userId);

      setSelectedCpu(
        configurationResponse.cpuId
          ? hardwareOptions.cpus.find((cpu) => cpu.value.id === configurationResponse.cpuId)
          : null
      );
      setSelectedGpu(
        configurationResponse.gpuId
          ? hardwareOptions.gpus.find((gpu) => gpu.value.id === configurationResponse.gpuId)
          : null
      );
      setSelectedRam(
        configurationResponse.ramId
          ? hardwareOptions.rams.find((ram) => ram.value.id === configurationResponse.ramId)
          : null
      );
    } catch (error) {
      console.error("Error fetching configuration:", error);
    }
    };

  const fetchHardwareOptions = async () => {
    try {
      const [cpuResponse, gpuResponse, ramResponse] = await Promise.all([
        CpuAPI.getCPUs(),
        GpuAPI.getGPUs(),
        RamAPI.getRAMs(),
      ]);

      const mappedOptions = {
        cpus: mapHardwareOptions(cpuResponse || []),
        gpus: mapHardwareOptions(gpuResponse || []),
        rams: mapHardwareOptions(ramResponse || []),
      };

        setHardwareOptions(mappedOptions);
      return mappedOptions; 
    } catch (error) {
      console.error("Error fetching hardware options:", error);
      setHardwareOptions({ cpus: [], gpus: [], rams: [] });
      return { cpus: [], gpus: [], rams: [] }; 
    }
  };

  const handleSaveConfiguration = async () => {
    try {
      const currentConfiguration  = {
        cpuId: selectedCpu ? selectedCpu.value.id : null,
        gpuId: selectedGpu ? selectedGpu.value.id : null,
        ramId: selectedRam ? selectedRam.value.id : null,
      };
      debugger
      if(userId != undefined){
        await SystemConfigurationAPI.updateConfiguration(userId, currentConfiguration );
      }
      
      if (onSave) {
        onSave(currentConfiguration);
      }
      toast("Configuration saved successfully!");
    } catch (error) {
      toast("Error saving configuration:", error);
    }
  };

  return (
    <div className="modal" >
      <div className="modal-content">
        <h2>Edit System Configuration</h2>
        <div className="form-group" >
          <label>CPU</label>
          <Select
            options={hardwareOptions.cpus}
            value={selectedCpu}
            onChange={(selected) => setSelectedCpu(selected)}
            isClearable
            placeholder="Select CPU..."
            styles={{
              control: (provided) => ({
                ...provided,
                minHeight: "50px",
              }),
              menu: (provided) => ({
                ...provided,
                fontSize: "16px", 
              }),
            }}
          />
        </div>
        <div className="form-group">
          <label>GPU</label>
          <Select
            options={hardwareOptions.gpus}
            value={selectedGpu}
            onChange={(selected) => setSelectedGpu(selected)}
            isClearable
            placeholder="Select GPU..."
            styles={{
              control: (provided) => ({
                ...provided,
                minHeight: "50px",
              }),
              menu: (provided) => ({
                ...provided,
                fontSize: "16px",
              }),
            }}
          />
        </div>
        <div className="form-group">
          <label>RAM</label>
          <Select
            options={hardwareOptions.rams}
            value={selectedRam}
            onChange={(selected) => setSelectedRam(selected)}
            isClearable
            placeholder="Select RAM..."
            styles={{
              control: (provided) => ({
                ...provided,
                minHeight: "50px",
              }),
              menu: (provided) => ({
                ...provided,
                fontSize: "16px",
              }),
            }}
          />
        </div>
        <div className="form-actions">
          <button className="btn btn-success" onClick={handleSaveConfiguration}>
            Save
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemConfiguration;
