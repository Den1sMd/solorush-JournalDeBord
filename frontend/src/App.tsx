import { useEffect, useState } from "react";
import type { Log } from "../types/Log";

function App() {
  const [equipement, setEquipement] = useState(false);
  const [logs, setLogs] = useState<Log[]>([]);
  const armes = [
    {
      id: 1,
      name: "ak47",
      path: "weapons/AK-47_Gold_Arabesque.png",
    },

    {
      id: 2,
      name: "awp",
      path: "weapons/AWP_Dragon_Lore.png",
    },

    {
      id: 3,
      name: "Deagle",
      path: "weapons/Desert_Eagle_Printstream.png",
    },

    {
      id: 4,
      name: "Karambit",
      path: "weapons/Karambit_Doppler.png",
    },

    {
      id: 5,
      name: "M4",
      path: "weapons/M4A1-S_Fade.png",
    },
  ];

  function equipementchange() {
    setEquipement(true);
  }

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch("http://localhost:5174/logs");
      const cleanData = (await rawData.json()) as Log[];
      setLogs(cleanData);
    }
    fetchData();
  }, [equipement]);

  return (
    <>
      <header className="header-container">
        <button onClick={equipementchange} className="equipement">
          Mon Equipement
        </button>
      </header>
      <div className="content-image-text">
        <div className="container-text-main">
          <h1 className="main-text">Choisi tes armes dés maintenant !</h1>
          <div className="for-border-under-text"></div>
        </div>
        <div className="container-for-main-image">
          <img className="main-image" src="cs2-logo.jpeg" alt="cs-2-logo" />
        </div>
      </div>

      <div className="container-weapons">
        <div className="main-container-for-weapons">
          {armes.map((arme) => (
            <div key={arme.id} className="container-each-weapon">
              <img src={arme.path} alt={arme.name} className="image-weapons" />
              <div className="container-button-action">
                <button className="button-action">Add</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p>aa</p>
      </div>

      <div className="footer"></div>
    </>
  );
}

export default App;
