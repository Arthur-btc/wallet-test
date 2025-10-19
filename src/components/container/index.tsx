import { ReactNode, useEffect, useState } from "react";

import { Background, Content } from "./styles";

import { CardShape } from "./card-shape";
import { AnimatedLoading } from "@components/animated-loading";
import { useCards } from "@context/cards";

type ContainerProps = {
  children: ReactNode;
  showShapes?: boolean;
};

export function Container({ children, showShapes = false }: ContainerProps) {
  const [shouldShowShapes, setShouldShowShapes] = useState<boolean>(showShapes);

  const [showContent, setShowContent] = useState<boolean>(true);

  const { loading: cardsLoading } = useCards();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const loading = cardsLoading;

  useEffect(() => {
    if (loading) {
      setShowContent(false);
      setShouldShowShapes(true);
      setIsLoading(true);
    }
  }, [loading]);

  function endAnimation() {
    setIsLoading(false);
    setShouldShowShapes(false);
    setShowContent(true);
  }

  useEffect(() => {
    if (!isLoading && !loading && !shouldShowShapes && showShapes)
      setShouldShowShapes(true);
  }, [children, loading, isLoading, showContent]);

  return (
    <Background>
      {shouldShowShapes && <CardShape shouldAnimate={isLoading} />}
      {isLoading && (
        <AnimatedLoading show={loading} onEndAnimation={() => endAnimation()} />
      )}
      {showContent && <Content>{children}</Content>}
      {shouldShowShapes && (
        <CardShape shouldAnimate={isLoading} position="bottom" />
      )}
    </Background>
  );
}
