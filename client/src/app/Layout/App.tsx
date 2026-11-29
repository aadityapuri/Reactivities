import { Box, Container, CssBaseline } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react"
import NavBar from "./NavBar";
import ActivityDashboard from "../../features/activities/dashboard/ActivityDashboard";

function App() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<Activity | undefined>(activities[0]);
  const [editMode,SetEditMode] = useState(false);
  
  useEffect(() => {
    axios.get<Activity[]>('https://localhost:5001/api/activities')
    .then(response => setActivities(response.data))
  }, [])

  const handleSelectedActivity = (id: string) => {
    setSelectedActivity(activities.find(x => x.id===id));
  }

  const handleCancelSelectedActivity = ()=>{
    setSelectedActivity(undefined);
  }

  const handleOpenForm = (id?: string) => {
    if(id) handleSelectedActivity(id);
    else handleCancelSelectedActivity();
    SetEditMode(true);
  }

  const handleCloseForm = () => {
    SetEditMode(false);
  }

  const handleSubmitForm = (activity: Activity) => {
    if(activity.id){
      setActivities(activities.map(x=> x.id===activity.id ? activity : x))
    }
    else{
      const newActivity = {...activity, id:activities.length.toString()};
      setActivities([...activities, newActivity]);
    }
    SetEditMode(false);
    setSelectedActivity(activity);
  }

  const handleDeleteActivity = (id: string) => {
    setActivities(activities.filter(x => x.id !== id));
  }

  return (
    <Box sx={{bgcolor: '#eeeeee'}}>
      <CssBaseline />
      <NavBar showCreateActivityForm={handleOpenForm}/>
      <Container maxWidth='xl' sx={{mt: 3}}>
        <ActivityDashboard 
          activities={activities} 
          selectedActivity={selectedActivity}
          selectActivity={handleSelectedActivity} 
          cancelSelectedActivity={handleCancelSelectedActivity}
          editMode={editMode}
          openForm={handleOpenForm}
          closeForm={handleCloseForm}
          submitForm={handleSubmitForm}
          deleteActivity={handleDeleteActivity}
        />
      </Container>
    </Box>
  )
}

export default App
