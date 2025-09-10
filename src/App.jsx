import { IoLocationSharp } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { PiThermometerDuotone } from "react-icons/pi";
import { PiThermometerColdDuotone } from "react-icons/pi";
import { FaDroplet } from "react-icons/fa6";
import { FiWind } from "react-icons/fi";
import { useEffect, useState } from "react";



function App() {
  const [cidade, setCidade] = useState("");
  const [resultado, setResultado] = useState("");
  const [temperatura, setTemperatura] = useState("")
  const [tempMax, setTempmax] = useState("")
  const [tempMin, setTempmin] = useState("")
  const [umidade, setUmidade] = useState("")
  const [ventos, setVentos] = useState("")
  const [description, setDescription] = useState("")
  const [icon, setIcon] = useState("")
  const apiKey = "85971eb74de6c2414ccee819752c5832"
 

   const fetchClima = async(nomeCidade) => {
     try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${nomeCidade}&appid=${apiKey}&lang=pt_br&units=metric`
      const res = await fetch(url);
      const data = await res.json();

      if(data.cod === 200) {
        setResultado(`${data.name}, ${data.sys.country}`)
        setTemperatura(`${data.main.temp.toFixed(1)}`)
        setTempmax(`${data.main.temp_max.toFixed(1)}`)
        setTempmin(`${data.main.temp_min.toFixed(1)}`)
        setUmidade(`${data.main.humidity}`)
        setVentos(`${data.wind.speed}`)
        setDescription(`${data.weather[0].description}`)
        setIcon(`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`)
      } else {
        return alert("Cidade não encontrada, tente novamente.")
      }
    } catch(error) {
      console.log("Erro:", error)
    setResultado("Erro ao buscar")
  }
   }
  useEffect(() => {
    fetchClima("Santos")
  }, [])

 const handleSubmit = async (e) => {
    e.preventDefault();
    if(!cidade) return
    fetchClima(cidade)
    setCidade("")
 }
  return (
    <>
        <div id="container">
            <form id="search" onChange={(e) => setCidade(e.target.value)} onSubmit={handleSubmit}>
        <IoLocationSharp color="#000" id="locIcon"/>
        <input value={cidade} type="search" id="city-name" placeholder="Buscar cidade"/>
        <button type="submit"><FaSearch color="black" /></button>
            </form>
    <div id="weather" className="show">
      <h1 id="tittle">{resultado || "Santos, BR"}</h1>
        <div id="infos">
        <div id="temp">
        <img id="tempImg" src= {icon || "https://openweathermap.org/img/wn/10d@2x.png"} />
        
        <div>
          <p id="tempValue">
              {temperatura || 32} <sup>C°</sup>
          </p>
          <p id="tempDescription">
          {description || "Nublado"}
          </p>
        </div>
      </div>

      <div id="otherInfos">
        <div id="info">
          < PiThermometerDuotone id="TempmaxIcon" className="icon" />

          <div>
            <h2>Temp. max</h2>
            <p id="tempMax">{tempMax || 32} <sup>C°</sup></p>
          </div>
        </div>
        <div id="info">
          < PiThermometerColdDuotone id="tempminIcon" className="icon" />

          <div>
            <h2>Temp. min</h2>
            <p id="tempMin">{tempMin || 18} <sup>C°</sup></p>
          </div>
        </div>
        <div id="info">
          < FaDroplet id="humidityIcon" className="icon" />

          <div>
            <h2>Umidade</h2>
            <p id="humidity"> {umidade || "50%"}%</p>
          </div>
        </div>
        <div id="info">
          < FiWind id="windIcon" className="icon" />

          <div>
            <h2>Ventos</h2>
            <p id="wind">{ventos || "5"}Km/h</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
    </>
  )
}


export default App
