import styled from "@emotion/styled";

export const SectionSubtitle = styled.h3`
  font-size: 1.1rem;
  color: #9ca3af;
  margin: 1.5rem 0 1rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

export const Card = styled.div`
  display: grid;
  grid-gap: 2rem;
  margin-bottom: 3rem;
  grid-template-columns: 1fr;
  padding: 1.5rem 1.5rem 2rem;
  overflow: hidden;
  border-radius: 14px;
  border: 1px solid
    ${({ highlight }) =>
      highlight ? "rgba(99, 102, 241, 0.45)" : "rgba(255, 255, 255, 0.06)"};
  background: ${({ highlight }) =>
    highlight
      ? "linear-gradient(135deg, rgba(99,102,241,0.14), rgba(16,185,129,0.08))"
      : "rgba(21,20,24,0.85)"};
  box-shadow: 0 18px 50px -20px rgba(0, 0, 0, 0.45);
  @media (min-width: 992px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const CardLeft = styled.div`
  justify-self: center;
  height: 100%;
  img {
    object-fit: cover;
  }
`;

export const CardRight = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  h4 {
    font-size: 1.5rem;
    font-weight: 400;
    color: #f3f4f6;
  }

  p {
    font-weight: 400;
    max-width: 95%;
    margin-top: 10px;
    margin-bottom: 1rem;
    color: rgba(243, 244, 246, 0.92);
    text-align: center;

    @media (min-width: 992px) {
      text-align: start;
    }
  }
  @media (min-width: 992px) {
    align-items: flex-start;
    margin-top: 1rem;
  }
`;

export const CardHeader = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const BtnGroup = styled.div`
  height: 70px;
  display: flex;
  align-items: center;

  .btn {
    padding: 10px 20px;
    font-size: 1rem;
    font-weight: bold;
    text-decoration: none;
    border: none;
    border-radius: 5px;
    transition: all 0.3s ease-in-out;
    cursor: pointer;
    margin-right: 10px;
  }

  .PrimaryBtn {
    background-color: rgb(68, 0, 255);
    color: #ffffff;
  }

  .PrimaryBtn:hover {
    background-color: rgb(104, 0, 224);
  }

  .SecondaryBtn {
    background-color: transparent;
    color: rgb(68, 0, 255);
    border: 2px solid rgb(68, 0, 255);
  }

  .SecondaryBtn:hover {
    background-color: rgb(104, 0, 224);
    color: #ffffff;
  }
`;


export const TechCardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  @media (min-width: 992px) {
    justify-content: flex-start;
  }
`;

export const TechCard = styled.div`
  border-radius: 10px;
  background-color: #f5f5f5;
  padding: 5px 10px;
  margin: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 400;
  color: rgba(0, 0, 0, 0.815);
  cursor: default;
  box-shadow: 0px 2px 5px rgba(160, 170, 180, 0.6);
`;

export const FeaturedBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: rgba(99, 102, 241, 0.16);
  color: #c7d2fe;
  font-size: 0.85rem;
  letter-spacing: 0.03em;
  border: 1px solid rgba(99, 102, 241, 0.35);
`;
