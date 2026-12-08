import {
  Container,
  Badge,
  Link,
  List,
  ListItem,
  Divider,
  HStack
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, Meta } from '../../components/work'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => {
  return (
    <Layout title="DTLABC">
      <Container>
        <Title>
          The DTLA BookClub <Badge>2022</Badge>
        </Title>
        <Meta>Description</Meta>
        <P>
          This project is a marketing site for a new type of bookclub in
          Downtown Los Angeles, curated specifically for creatives
        </P>
        <Divider my={2} />
        <Meta>Functionality</Meta>
        <P>
          The design is inspired by the Apple website and the store and database
          is fully integrated with Stripe
        </P>
        <Divider my={2} />
        <Meta>Tools</Meta>
        <P>Next.js, Tailwind, Vercel, Google Analytics </P>
        <Divider my={2} />
        <List ml={4} my={4}>
          <ListItem>
            <HStack spacing={0.25}>
              <Meta>Website</Meta>
              <Link href="https://thedtlabookclub.vercel.app/">
                THEDTLABC <ExternalLinkIcon mx="2px" />
              </Link>
            </HStack>
          </ListItem>
          <ListItem>
            <Meta>GitHub</Meta>
            <Link href="https://github.com/boakyeni/paralax_THEDTLABC">
              Source Code <ExternalLinkIcon mx="2px" />
            </Link>
          </ListItem>
        </List>
      </Container>
    </Layout>
  )
}

export default Work
