// ./components/FAQAccordion.jsx
import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Box from '@mui/material/Box';
import theme from '../theme'; // Import theme directly

// FAQ data about Genshin Impact (only three)
const faqData = [
  { 
    id: 'panel1', 
    question: 'What is Genshin Impact?', 
    answer: 'Genshin Impact is an open-world action RPG developed by miHoYo. It features elemental combat, exploration, and a vast world inspired by Chinese mythology.' 
  },
  { 
    id: 'panel2', 
    question: 'How do I get started in Genshin Impact?', 
    answer: 'Create an account, download the game, and begin your adventure in Teyvat. Complete the tutorial quests to learn the basics of combat, exploration, and character building.' 
  },
  { 
    id: 'panel3', 
    question: 'What are Elements in Genshin Impact?', 
    answer: 'Elements are core to combat: Pyro (fire), Hydro (water), Electro (lightning), Anemo (wind), Geo (earth), Dendro (nature), and Cryo (ice). Use them to create reactions for strategic gameplay.' 
  },
];

function FAQAccordion({ compact }) {
  // State to track the currently expanded panel (null means none open)
  const [expandedPanel, setExpandedPanel] = useState(null);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpandedPanel(isExpanded ? panel : null); // Open the clicked one, close others
  };

  return (
    <Box
      sx={{
        bgcolor: theme.palette.background.paper,  // Use theme background
        borderRadius: compact ? '8px' : '12px',  // Smaller radius for compact
        boxShadow: compact ? 2 : 3,  // Lighter shadow for compact
        p: compact ? 0.8 : 1.3,  // Adjust padding based on compact
        // Add any other styles here
      }}
    >
      {faqData.map((item) => (
        <Accordion
          key={item.id}
          expanded={expandedPanel === item.id}  // Control expansion
          onChange={handleChange(item.id)}  // Handle clicks
          sx={{
            bgcolor: theme.palette.background.default,  // Use theme background for accordions
            color: theme.palette.text.primary,  // Use theme text color
            '&:before': { display: 'none' },  // Remove default divider if desired
            '&.Mui-expanded': {
              bgcolor: theme.palette.action.selected,  // Highlight expanded panel with theme color
            },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: theme.palette.text.secondary }} />}  // Theme color for icon
            aria-controls={`${item.id}-content`}
            id={`${item.id}-header`}
            sx={{
              '& .MuiAccordionSummary-content': {
                color: theme.palette.text.primary,  // Theme text color
              },
            }}
          >
            <Typography variant={compact ? 'body2' : 'body1'} sx={{ color: theme.palette.text.primary }}>
              {item.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ color: theme.palette.text.secondary }}> 
            <Typography variant={compact ? 'body2' : 'body1'}>
              {item.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}

export default FAQAccordion;
