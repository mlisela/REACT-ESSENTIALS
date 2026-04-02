import { useState } from "react";

import TabButton from "./TabButton";
import Section from "./Section";
import Tabs from "./Tabs";
import { EXAMPLES } from "../data"; 

export default function Examples() {

    const [selectedTopic, setSetectedTopic] = useState();

    function handleSelect(selectedButton) {
        setSetectedTopic(selectedButton);
    }

    return (
        <Section title={"Examples"} id="examples">
            <Tabs 
                buttons={
                    <>
                        <TabButton isActive={selectedTopic === 'components'} onSelect={() => handleSelect('components')}>Components</TabButton>
                        <TabButton isActive={selectedTopic === 'jsx'} onSelect={() => handleSelect('jsx')}>JSX</TabButton>
                        <TabButton isActive={selectedTopic === 'props'} onSelect={() => handleSelect('props')}>Props</TabButton>
                        <TabButton isActive={selectedTopic === 'state'} onSelect={() => handleSelect('state')}>State</TabButton>
                    </>
                }
            
            >
            {!selectedTopic && <p>Please select a topic.</p>}
            {selectedTopic && (
                <div id="tab-content">
                    <h3>{EXAMPLES[selectedTopic].title}</h3>
                    <p>{EXAMPLES[selectedTopic].description}</p>
                    <pre>
                        <code>
                            {EXAMPLES[selectedTopic].code}
                        </code>
                    </pre>
                </div>
            )}
            </Tabs>
        </Section>
    );
}