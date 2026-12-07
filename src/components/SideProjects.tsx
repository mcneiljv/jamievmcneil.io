import { Typography } from '@mui/material';
import { strings } from '../constants/strings';
import Position from './Position';
import { Company, EducationAndProjectsTitle, Positions, SectionHeading } from './Styles.css';

const SideProjects = () => (
  <>
    <SectionHeading variant="h4" component="h2" sx={{ mt: 3, mb: 2 }}>
      {strings.SIDE_PROJECTS}
    </SectionHeading>

    <Company>
      <EducationAndProjectsTitle>
        <Typography variant="h6" component="h3">
          {strings.GAME_DEV}
        </Typography>
        <Typography variant="body1" component="p">
          {strings.GAME_DEV_DATES}
        </Typography>
      </EducationAndProjectsTitle>
      <Positions>
        <Position
          title={strings.BELLAS_DAY_OUT}
          description={strings.BELLAS_DAY_OUT_DESCRIPTION}
          link="https://jamiemcneil.itch.io/bellas-day-out"
          linkText={strings.BELLAS_DAY_OUT_ITCH}
          skills={['Godot Engine', 'GDScript', 'Asperite']}
        />
        <Position
          title={strings.MISC_GODOT_PROJECTS}
          description={strings.GAME_DEV_DESCRIPTION}
          link="https://github.com/search?q=user%3Amcneiljv+topic%3Agame-development&type=repositories"
          linkText={strings.GAME_DEV_TAG_GITHUB}
          skills={['Godot Engine', 'GDScript', 'Asperite', 'FL Studio']}
        />
      </Positions>
    </Company>
    <Company>
      <EducationAndProjectsTitle>
        <Typography variant="h6" component="h3">
          {strings.PIXEL_ART}
        </Typography>
        <Typography variant="body1" component="p">
          {strings.GAME_DEV_DATES}
        </Typography>
      </EducationAndProjectsTitle>
      <Positions>
        <Position
          title={strings.MISC_PIXEL_ART}
          description={strings.PIXEL_ART_DESCRIPTION}
          link="https://lospec.com/radicalnetrunner"
          linkText={strings.PIXEL_ART_LOSPEC}
          skills={['Asperite', 'Lospec']}
        />
      </Positions>
    </Company>
  </>
);

export default SideProjects;
