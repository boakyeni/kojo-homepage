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
    <Layout title="Model Fitting">
      <Container>
        <Title>
          Model Fitting <Badge>2022</Badge>
        </Title>
        <Meta>Description</Meta>
        <P>
          This solo project was created for Ph.D. researchers at the University
          of Southern California
        </P>
        <Divider my={2} />
        <Meta>Functionality</Meta>
        <P>User-friendly Desktop GUI for fitting data</P>
        <Divider my={2} />
        <Meta>Tools</Meta>
        <P>PyQt5, matplotlib, lmfit</P>
        <Divider my={2} />
        <List ml={4} my={4}>
          <ListItem>
            <HStack spacing={0.25}>
              <Meta>Website</Meta>
              <Link href="https://pypi.org/project/complex-curve-fit-gui/">
                PyPi <ExternalLinkIcon mx="2px" />
              </Link>
            </HStack>
          </ListItem>
          <ListItem>
            <Meta>GitHub</Meta>
            <Link href="https://github.com/boakyeni/data-visualization-and-curve-fitting">
              Source Code <ExternalLinkIcon mx="2px" />
            </Link>
          </ListItem>
        </List>
      </Container>
    </Layout>
  )
}

export default Work
