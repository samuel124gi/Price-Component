import {
  Heading,
  LeftContainer,
  InnerContainer,
  MainContainer,
  Description,
  Button,
  RightContainer,
  RightContainerText,
  Title,
  TextContainer,
  BottomTextContainer,
  BottomContainer,
  SubscriptionType,
  Container,
  Price,
  Duration,
  MiddleContainer,
  LeftContainerText,
  RightContainerHeading,
} from "./styles";

const Main = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <TextContainer>
          <Title>Join our community</Title>
          <BottomTextContainer>
            <Heading>30-day, hassle-free money back guarantee</Heading>
            <Description>
              Gain access to our full library of tutorials along with expert
              code reviews. <br /> Perfect for any developers who are serious
              about honing their skills.
            </Description>
          </BottomTextContainer>
        </TextContainer>
        <BottomContainer>
          <LeftContainer>
            <SubscriptionType>Monthly Subscription</SubscriptionType>
            <MiddleContainer>
              <Container>
                <Price>$29</Price>
                <Duration>per month</Duration>
              </Container>
              <LeftContainerText>
                Full access for less than $1 a day
              </LeftContainerText>
            </MiddleContainer>
            <Button>Sign up</Button>
          </LeftContainer>
          <RightContainer>
            <RightContainerHeading>Why Us</RightContainerHeading>
            <RightContainerText>
              Tutorials by industry experts <br /> Peer & expert code review
              <br />
              Coding exercises <br /> Access to our GitHub repos <br />
              Community forum <br />
              Flashcard decks <br />
              New videos every week
            </RightContainerText>
          </RightContainer>
        </BottomContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
