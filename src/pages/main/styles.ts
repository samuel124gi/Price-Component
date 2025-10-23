import styled from "@emotion/styled";
import colors from "../../styles/colors";

export const MainContainer = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100vw;
  background: ${colors.primary01};
`;
export const InnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 700px;
  max-width: 700px;
  align-items: center;
  z-index: 11;
  justify-content: space-between;
  border-radius: 10px;
  overflow: hidden;
`;
export const BottomTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
export const TextContainer = styled.div`
  display: flex;
  width: 100%;
  padding: 40px;
  gap: 32px;
  flex-direction: column;
  background: ${colors.white};
`;

export const Title = styled.h1`
  font-weight: bold;
  color: ${colors.primary02};
  font-size: 24px;
  line-height: 115%;
  letter-spacing: -0.25px;
`;
export const Heading = styled.h1`
  color: ${colors.secondary03};
  font-size: 18px;
  line-height: auto;
  font-weight: bold;
  letter-spacing: -0.22px;
`;

export const Description = styled.p`
  font-weight: 300;
  color: ${colors.secondary02};
  font-size: 16px;
  line-height: 165%;
  letter-spacing: 0;
`;
export const BottomContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  width: 100%;
  height: 259px;
`;

export const LeftContainer = styled.div`
  width: 100%;
  height: 100%;
  background-color: ${colors.primary02};
  display: flex;
  flex-direction: column;
  padding: 40px;
  justify-content: space-between;
`;
export const Container = styled.div`
  background-color: ${colors.primary02};
  display: flex;
  gap: 10px;
  align-items: center;
`;
export const MiddleContainer = styled.div`
  display: flex;
  flex-direction: column;
`;
export const SubscriptionType = styled.h1`
  font-size: 18px;
  letter-spacing: -0.25px;
  color: ${colors.white};
  font-weight: bold;
  line-height: 115%;
`;
export const Price = styled.h1`
  font-size: 32px;
  letter-spacing: -0.4px;
  color: ${colors.white};
  font-weight: bold;
  line-height: 115%;
`;
export const Duration = styled.p`
  font-size: 16px;
  letter-spacing: -0.5px;
  color: ${colors.white};
  font-weight: 300;
  line-height: 165%;
  opacity: 0.5;
`;
export const LeftContainerText = styled.p`
  font-size: 16px;
  letter-spacing: -0.5px;
  color: ${colors.white};
  font-weight: 300;
  line-height: 165%;
`;
export const Button = styled.button`
  border-radius: 5px;
  border: none;
  align-items: center;
  justify-content: center;
  display: flex;
  height: 48px;
  cursor: pointer;
  width: 234px;
  z-index: 11;
  font-size: 15px;
  letter-spacing: 0px;
  font-weight: bold;
  color: ${colors.white};
  background-color: ${colors.secondary03};
`;

export const RightContainer = styled.div`
  display: flex;
  padding: 30px 40px;
  flex-direction: column;
  justify-content: center;
  background: ${colors.secondary01};
  height: 100%;
  gap: 16px;
`;
export const RightContainerHeading = styled.div`
  font-weight: bold;
  color: ${colors.white};
  font-size: 16px;
  line-height: 115%;
  letter-spacing: -0.25px;
`;
export const RightContainerText = styled.div`
  font-weight: 200;
  color: ${colors.white};
  font-size: 14px;
  line-height: 145%;
  letter-spacing: 0px;
  opacity: 0.75;
`;

export const Label = styled.label`
  align-items: flex-end;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
  justify-content: center;
`;

export const ErrorContainer = styled.div`
  position: absolute;
  right: 10px;
  top: 10px;
`;
