import { useState } from "react";
import useWorkoutsContext from "../hooks/useWorkoutsContext";
import useAuthContext from "../hooks/useAuthContext";

const WorkoutForm = () => {
  const { dispatch } = useWorkoutsContext();
  const { user } = useAuthContext();
  console.log(user)

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showName, setShowName] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [emptyFields, setEmptyFields] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const workout = { title, description, showName };
    setIsLoading(true);

    const response = await fetch("/api/msgBoards", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify(workout),
    });
    const json = await response.json();

    if (!response.ok) {
      setError(json.err || "请求错误");
      setEmptyFields(json.emptyFields);
      console.log(json.emptyFields);
      setIsLoading(false);
      return;
    }

    console.log("新博客创建 :", json);
    setIsLoading(false);
    setTitle("");
    setShowName("");
    setDescription("");
    setError(null);
    setEmptyFields([]);
    dispatch({ type: "CREATE_WORKOUT", payload: json });
  };

  return (
    <div className="workout-form">
      <h2>创建新留言</h2>
      <form onSubmit={handleSubmit}>
        <label>留言板标题：</label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={emptyFields.includes("title") ? "error" : ""}
          placeholder="标题"
        />
        <label>博客简介：</label>
        <input
          type="String"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={emptyFields.includes("description") ? "error" : ""}
        />
        <label>
          是否匿名发布
          <input
            type="checkbox"
            value={showName}
            onChange={(e) => setShowName(e.target.value)}
            className={emptyFields.includes("showName") ? "error" : ""}
          />
        </label>
        <button disabled={isLoading} type="submit">
          {isLoading ? "创建中..." : "创建"}
        </button>

        {error && <div className="error">{error}</div>}
      </form>
    </div>
  );
};

export default WorkoutForm;
