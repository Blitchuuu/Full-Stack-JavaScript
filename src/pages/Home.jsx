import reactImg1 from "../assets/post6.jpg";
import reactImg2 from "../assets/post9.jpg";
import reactImg3 from "../assets/post10.jpg";
import reactImg4 from "../assets/post11.jpg";
import reactImg5 from "../assets/post12.jpg";
import reactImg6 from "../assets/post13.jpg";



import { 
  Grid, Card, CardContent, CardMedia, CardActions, 
  Typography, Button 
} from "@mui/material"; 
  
const items = [ 
  { id: 1, title: "React", desc: "UI Library", 
    img: reactImg1 }, 
  { id: 2, title: "MUI", desc: "Component Library", 
    img: reactImg2 }, 
  { id: 3, title: "Node.js", desc: "Backend Runtime", 
    img: reactImg3 }, 
  { id: 4, title: "React", desc: "UI Library", 
    img: reactImg4 }, 
  { id: 5, title: "MUI", desc: "Component Library", 
    img: reactImg5 }, 
  { id: 6, title: "Node.js", desc: "Backend Runtime", 
    img: reactImg6 },  
]; 
  
function Home() { 
  return ( 
    <Grid container spacing={3}> 
      {items.map(item => ( 
        <Grid size={{ xs: 15, sm: 6, md: 4 }} 
          key={item.id}> 
          <Card sx={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column', 
            '&:hover': { boxShadow: 8 }, 
            transition: 'box-shadow 0.3s' 
          }}> 
            <CardMedia component="img" height={180} 
              image={item.img} alt={item.title} /> 
            <CardContent sx={{ flex: 1 }}> 
              <Typography variant="h6"> 
                {item.title} 
              </Typography> 
              <Typography color="text.secondary"> 
                {item.desc} 
              </Typography> 
            </CardContent> 
            <CardActions> 
              <Button size="small">Learn More</Button> 
            </CardActions> 
          </Card> 
        </Grid> 
      ))} 
    </Grid> 
  ); 
} 
export default Home; 
