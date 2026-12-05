import { Grid } from "@mui/material";
import ActivityList from "./ActivityList";
import ActivityDetails from "../details/ActivityDetails";
import ActivityForm from "../form/ActivityForm";

type Props = {
  activities: Activity[];
  selectedActivity?: Activity;
  selectActivity: (id: string) => void;
  cancelSelectedActivity: () => void;
  editMode: boolean;
  openForm: (id: string) => void;
  closeForm: () => void;
  deleteActivity : (id: string) => void;
}

export default function ActivityDashboard({ activities, 
    selectedActivity, 
    selectActivity, 
    cancelSelectedActivity, 
    editMode, 
    openForm, 
    closeForm,
    deleteActivity
  }: Props) {
  return (
    <Grid container spacing={3}>
      <Grid size={7}>
        <ActivityList 
          activities={activities} 
          selectActivity = {selectActivity} 
          deleteActivity = {deleteActivity}
        />
      </Grid>
      <Grid size={5}>
        {selectedActivity && 
          !editMode &&
          <ActivityDetails 
            selectedActivity={selectedActivity} 
            cancelSelectedActivity={cancelSelectedActivity} 
            openForm={openForm}
          />}
        {editMode && 
          <ActivityForm 
            closeForm={closeForm} 
            activity={selectedActivity}
          />}
      </Grid>
    </Grid>
  )
}