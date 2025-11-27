async function getActivity() {
    const response = await fetch(`https://api.github.com/users/${username}/events`,
        {
            headers:{
                "User-Agent" : "Node.js"
            },
        },
    );

    if(!response.ok) {
        if(response.status=== 404){
            throw new Error("User not found")
        }else {
            throw new Error(`Error fetching data: ${response.status}`)
        }
    };

    return response.json();
}

function displayActivity(events) {
    if(events.length === 0){
        console.log("No recent activity found");
        return;
    }

    events.forEach((event)=>{
        let action;
        switch (event.type){
            case "PushEvent":
                const commitCount = event.payload.commits.length;
                action = `Pushed ${commitCount} commit(s) to ${event.repo.name}`;
                break;
            case "IssuesEvent":
                action = `${event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1)}`;
                break;
            case "WatchEvent" :
                action = `Starred ${event.repo.name}`;
                break;
            case "ForkEvent" :
                action = `Forked ${event.repo.name}`;
                break;
            case "CreateEvent" :
                action = `Created ${event.payload.ref_type} in ${event.repo.name}`;
                break;
            default :
                action = `${event.type.replace("Event", "")} in ${event.repo.name}}`;
                break;
        }
        console.log(`- ${action}`);
    
    });
}

const username = process.argv[2];
if (!username){
    console.log("Please enter a username");
    return;
}

getActivity(username).then((events) =>{
        console.log("Username:", username);
        displayActivity(events); 
    })
    .catch((err)=>{
        console.log(err.message);
        process.exit(1);
    })