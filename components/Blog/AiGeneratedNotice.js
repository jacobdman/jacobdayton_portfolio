import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/** Shown when a blog post has `aiGenerated: true` in data/blogPosts.js */
export const AI_GENERATED_NOTICE_TEXT = 'This post was written with AI.';

const AiGeneratedNotice = ({ variant = 'prominent' }) => {
  const isCompact = variant === 'compact';

  return (
    <Box
      component="p"
      role="note"
      sx={{
        m: 0,
        px: isCompact ? 1.25 : 2,
        py: isCompact ? 0.5 : 1.25,
        borderRadius: 1,
        border: '1px solid',
        borderColor: 'grey.400',
        bgcolor: 'grey.100',
        display: 'inline-block',
        maxWidth: '100%',
      }}
    >
      <Typography
        component="span"
        variant={isCompact ? 'caption' : 'body2'}
        sx={{ color: 'text.secondary', fontWeight: 500 }}
      >
        {AI_GENERATED_NOTICE_TEXT}
      </Typography>
    </Box>
  );
};

export default AiGeneratedNotice;