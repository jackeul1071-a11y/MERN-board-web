import { useContext } from "react";
import { WorkoutContext } from "../context/WorkoutContext";

const useWorkoutsContext = () => {
  const context = useContext(WorkoutContext);

  if (!context) {
    throw Error("useWorkoutsContext must be used inside an workoutsReducer");
  }

  return context;
};

export default useWorkoutsContext;
