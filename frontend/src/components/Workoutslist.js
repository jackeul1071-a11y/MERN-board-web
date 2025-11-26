import { Link } from "react-router-dom";
import useWorkoutContext from "../hooks/useWorkoutsContext";
import useAuthContext from "../hooks/useAuthContext";
// date fns
import formatDistanceToNow from "date-fns/formatDistanceToNow";

const Workoutslist = ({ workout }) => {
  const { dispatch } = useWorkoutContext();
  const { user } = useAuthContext();

  const handleDelete = async () => {
    const response = await fetch("/api/msgBoards/" + workout._id, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${user.token}` },
    });
    const json = await response.json();

    dispatch({ type: "DELETE_WORKOUT", payload: json });
  };

  return (
    <div className="workout-preview">
      <Link to={`/workouts/${workout._id}`}>
        <h4>{workout.title}</h4>
        <p>
          <strong>Description: </strong>
          {workout.description}
        </p>

        <span>
          {formatDistanceToNow(new Date(workout.createdAt), {
            addSuffix: true,
          })}
        </span>
        <span style={{ float: 'right '}}>
          <small>创建于</small>
          {workout.creator?.userName || "未知用户"}
          {workout.creator?.email && ` (${workout.creator.email})`}
        </span>
      </Link>
      <button
        className="material-symbols-outlined"
        onClick={() => handleDelete(workout._id)}
      >
        delete
      </button>
    </div>
  );
};

export default Workoutslist;
