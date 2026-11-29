import { Grid } from "@mui/material";
import ActivityList from "./ActivityList";
import ActivityDetails from "../details/ActivityDetails";

type Props = {
  activities: Activity[];
  selectedActivity?: Activity;
  selectActivity: (id: string) => void;
  cancelSelectedActivity: () => void;
}

export default function ActivityDashboard({activities, selectedActivity, selectActivity, cancelSelectedActivity}: Props) {
  return (
    <Grid container spacing={3}>
      <Grid size={7}>
        <ActivityList 
          activities={activities} 
          selectActivity = {selectActivity} 
        />
      </Grid>
      <Grid size={5}>
        {selectedActivity && <ActivityDetails 
          activity={selectedActivity} 
          cancelSelectedActivity={cancelSelectedActivity} 
        />}
      </Grid>
    </Grid>
  )
}