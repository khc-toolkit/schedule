// libs
import { useState } from "react";

// components
import EventCard from "../../components/EventCard";
import DoubleEventChanger from "../../components/DoubleEventChanger";
import EmptyMessage from "../../components/EmptyMessage";

// constants
import events from "../../constants/events";

// styles
import classes from "./styles.module.css";

export default function EventsPage() {
  const [isWaitingEvent, setIsVaitingEvent] = useState(true);

  const eventsList = isWaitingEvent ? events.featureEvents : events.prevEvents;

  const isHasPrevEvents = events.prevEvents.length > 0;

  return (
    <div className={classes.root}>
      <div className={classes.events}>
        {eventsList.length === 0 ? (
          <EmptyMessage text={"Միջոցառումներ չկան"} />
        ) : (
          eventsList.map((eventData, ind) => (
            <EventCard data={eventData} key={ind} />
          ))
        )}
      </div>

      {isHasPrevEvents && (
        <DoubleEventChanger
          isWaitingEvent={isWaitingEvent}
          setIsWaitingEvent={setIsVaitingEvent}
        />
      )}
    </div>
  );
}
