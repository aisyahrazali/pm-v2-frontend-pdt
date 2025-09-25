import { useEffect, useState } from "react";
import { pingServer } from "../services/HealthService";

function HealthPage() {
    const [message, setMessage] = useState("");
    const [data, setData] = useState("");

    useEffect(() => {
        pingServer()
            .then((data) => {
                setMessage(data.message);
                setData(data.data);
            }) // assuming Laravel returns { "message": "pong" }
            .catch(() => setMessage("Server not reachable"));
    }, []);

    return <div>{message}{data && <pre>{JSON.stringify(data, null, 2)}</pre>}</div>;
}

export default HealthPage;
