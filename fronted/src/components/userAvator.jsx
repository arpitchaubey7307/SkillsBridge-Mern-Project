import { useEffect, useState } from "react";
import styles from "./userAvator.module.css";
import { useUser } from "../context/UserContext";
import { Link, useNavigate } from "react-router-dom";

function UserAvatar() {
  const { user, logout } = useUser();
  const [isShowModel, setIsShowModel] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    function toggleShowModel() {
      setIsShowModel(false);
    }
    document.addEventListener("click", toggleShowModel);
    return () => {
      document.removeEventListener("click", toggleShowModel);
    };
  }, []);
  return (
    <div className={styles.container}>
      <div
        className={styles.imageContainer}
        onClick={(e) => {
          e.stopPropagation();
          setIsShowModel(!isShowModel);
        }}
      >
        <img
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKMAAACUCAMAAADIzWmnAAAAZlBMVEX///8AAADe3t4+Pj78/PwEBAT5+fnk5OQhISHz8/Ps7Ozv7++qqqqdnZ1eXl55eXkmJiZycnJOTk7FxcVERETV1dWysrK/v7+Ojo4VFRU0NDSBgYHMzMykpKRJSUkaGhotLS1WVlZPUG1MAAAFQklEQVR4nO2ciXKrMAxFbfAChEAICZBAlv7/Tz4v2UjJggyib4bb6bRZJpzKlmRbooTMmjVr1qxZs2bN6iFmf4SR9DxPRqF5jk1J1KkoX6bJ+uj7/nGdpMvGcpI/AsqIiOJkR5+UxFIQJqamuyivVxcuTjmn+pvrR6s0nxrNWJCRPAmeTWhwNeYpaezEnGrIzWTz0i7AB2UeY9O5jzZPvKd2XDtlbLmPJ3RxRqL6MgdfY+q/oI4mAlS22a4/jPNV6+1EkMTb0HcGfDTl0ZsiVCor+u+m4tNw+1ts39Y2kW+9pc2ozL2X+HYMk+/4bkoWyIRMfAqLv1Vjp8X464G+q8AEVIExoLwfpJqSAeZoM1H3taFRLRATTtO5ivioU4Pn2yIDIXKaCRRGHRobgMNYNRiIJk+nQERlSBRGnWFWUDPSlURiLHqGnQc7cpwYCUkxd+EkGyF9KKBe/0gUz24czIjl2Qc4oEqIMUoYh+XBq2oEQkL6LhzbSlDseHZi3GMwMmj8ttphLH2EEyKl4fiIJHRkxFjo/hd2dJyPAsFp2OozyBudUXLhxonxiIFIXJY9lKYoMXzpxLhEYcydGEsEQkY8uNNwekbZLLBFQqH7Qk4TjPBI7IQEMXI9HRGkj5gDsBkDnENn5ZZHMOMaBdFsXsHnFBhebRVCU80R8XQvBjLibLiMbPjprwS1lpTT98WtDql354iFQ3WlGuA2NWYdSTFG35bh7lpHyIykOfXhUzYPGoLeY1H2mJL6fXih8Samz32+heQm7KDX4gQThx5+c5ikQ0Vdsvi2BBKY4D1NM0Dp048lbPXyvpyw54PI5AOkfi3BOah/AcmIiD+dPPuxmLIxhZjtTcqvJrsblF8f8tqbvPNMXZ556Zk+tKcYNPM7X6XepHQXmZgiD9d2M34Pmrsk/hOEGpExwUjoFdnjytfPCm9h3zAdmtYij6NHilA2ZRzHZeNddqjWWaI4j/DbDC+XVoHnpxDkldcaG5OwUEukn/hCibfuUV+L5d5OwHXxbluvCO3s3B8WyAO/WJoDFeseQdV0bwKibRVcPZ3S1RJ1q1Am7eXE6qcqZbtaKWRZ/dxbN42SkqCEc3UNmbUJbVQM1llVbLdSSq8pltm6cw2cSZQBZ3q108rR/NUy8vlp9fAUI5yHhzW/9dveLv38xC07/mJUyXHEcwBmvrdup+EaczNmB40KOeW5wzy9GHW/VDma46iPjXfPwwoy5ekwDqHus66sHRwZtcZpq1DDU7mzWak/shq+9Ux/nlv9v8WoIQd3HOUubmWZFqI9GR+YUbvLALOwxcnjlwsmIGMxKKFVMexGx6Fu9EI6TnpDMi6SIQJOm5EO2eqs9iuwnszPlNlQU9Kl1vEJshxoSjL5xakOiJFTf4Due/0BupdwkAT4G5LS1D0p6pHIf91NNqB2Q9zxxch5lIG+au9sSH0QOo7D3OTc/QoqcvQRtyURN0aHjszvGOnBdasILrF+z7hxbV8YYy3xDFm42VEcR2dUM9Ltpth+FTegTk5NFmy4/cFrcbcdWLQZNzZeGDfg4ghzbdv6mpGCE6LK1dlIi4lnudyyMvgOoVNq1wCNPoxIFEQtaJFk9Dz4IHA+ZKNsYzqVQTNNNHqSuekIXfxs3e5M6KPzFshYYoQdqx20Cn9AiY1W0FPTCpGxgiGKDJExgy0ret+p7iJgL/EC2tIKEbB7M9qjEVLqw+qdEi88Umhvu8RZ9VgFsFWFB7tZHZsRz2egjBh7wqtOQEb9/6uwdITdTxx6mML5bwazZs2aNWvWrFl/Wv8AAslFFkeb5zwAAAAASUVORK5CYII="
          alt=""
        />
      </div>
      {isShowModel && (
        <div className={styles.module}>
          <h3>
            {" "}
            Welcome {user?.name}({user.role}){" "}
          </h3>
          <ul>
            {user.role == "client" ? (
              <li>
                <Link to="/my-projects">My Project</Link>
              </li>
            ) : (
              <li>
                <Link to="/my-applications">My Application</Link>
              </li>
            )}
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              logout
            </button>
          </ul>
        </div>
      )}
    </div>
  );
}
export default UserAvatar;
