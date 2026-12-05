import { Box, Container, CssBaseline, Typography } from "@mui/material";
import { useState } from "react"
import NavBar from "./NavBar";
import ActivityDashboard from "../../features/activities/dashboard/ActivityDashboard";
import { useActivities } from "../../lib/hooks/useActivities";

function App() {
  // const [activities, setActivities] = useState<Activity[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<Activity | undefined>(undefined);
  const [editMode,SetEditMode] = useState(false);
  
  // useEffect(() => {
  //   axios.get<Activity[]>('https://localhost:5001/api/activities')
  //   .then(response => setActivities(response.data))
  // }, [])

  const {activities, isPending } = useActivities();

  const handleSelectedActivity = (id: string) => {
    setSelectedActivity(activities!.find(x => x.id===id));
    console.log(id);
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

  // const handleSubmitForm = (activity: Activity) => {
  //   // if(activity.id){
  //   //   setActivities(activities.map(x=> x.id===activity.id ? activity : x))
  //   // }
  //   // else{
  //   //   const newActivity = {...activity, id:activities.length.toString()};
  //   //   setActivities([...activities, newActivity]);
  //   // }
  //   console.log(activity);
  //   SetEditMode(false);
  //   setSelectedActivity(activity);
  // }

  // const handleDeleteActivity = async(id: string) => {
  //   await deleteActivity.mutateAsync(id);
  //   // setActivities(activities.filter(x => x.id !== id));
  //   console.log(id);
  // }

  return (
    <Box sx={{bgcolor: '#eeeeee', minHeight: '100vh'}}>
      <CssBaseline />
      <NavBar showCreateActivityForm={handleOpenForm}/>
      <Container maxWidth='xl' sx={{mt: 3}}>
        { !activities || isPending ?
          (
            <Typography>Loading...</Typography>
          ) : 
          (
            <ActivityDashboard 
              activities={activities} 
              selectedActivity={selectedActivity}
              selectActivity={handleSelectedActivity} 
              cancelSelectedActivity={handleCancelSelectedActivity}
              editMode={editMode}
              openForm={handleOpenForm}
              closeForm={handleCloseForm}
              // deleteActivity={handleDeleteActivity}
            />
          )
        }
      </Container>
    </Box>
  )
}

export default App
