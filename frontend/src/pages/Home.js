import useFetch from "../hooks/useFetch";
import { Link } from "react-router-dom";

// components
import Workoutslist from "../components/Workoutslist";
import WorkoutForm from "../components/WorkoutForm";

const Home = () => {
  const { workouts, isLoading, error } = useFetch("/api/msgBoards");

  return (
    <div className="home">
      {error && <div> {error}</div>}
      {isLoading && <div className="workout-load"> Loading... </div>}
      {!isLoading && workouts && (
        <>
          <div className="workout-list">
            <nav>
              <Link to="/login">广场</Link>
              <Link to="/signin">个人</Link>
            </nav>
            {workouts.map((workout) => (
              <Workoutslist workout={workout} key={workout._id} />
            ))}
          </div>
          <WorkoutForm />
        </>
      )}
    </div>
  );
};

export default Home;
