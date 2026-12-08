import {
  Container,
  Badge,
  Link,
  List,
  ListItem,
  Divider
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, Meta } from '../../components/work'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => {
  return (
    <Layout title="Madora Hair">
      <Container>
        <Title>
          Madora Hair <Badge>2023</Badge>
        </Title>
        <Meta>Description</Meta>
        <P>
          This project is a enterprise ready ecommerce site for Madora Hair LLC.
        </P>
        <Divider my={2} />
        <Meta>Functionality</Meta>
        <P>
          Complete integration with Shopify allows the store owner to have
          updates to pages and products made in the Shopify dashboard
          immediately reflected on site
        </P>
        <Divider my={2} />
        <Meta>Tools</Meta>
        <P>Next.js, Redux, HeadlessUI, Shopify, Google Analytics</P>
        <Divider my={2} />
        <List ml={4} my={4}>
          <ListItem>
            <Meta>GitHub</Meta>
            <Link href="https://github.com/boakyeni/madora">
              Source Code <ExternalLinkIcon mx="2px" />
            </Link>
          </ListItem>
        </List>
      </Container>
    </Layout>
  )
}

export default Work
