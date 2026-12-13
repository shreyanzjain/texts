I built sqlean, a small python app so I can practice SQL right in the terminal. Most SQL tutorials are just a lot of reading or stuck in some browser tab with too much stuff around the actual query box. Ugh, I really didn't want all that. I just wanted a simple prompt where I can type a query, see what comes back, and move on.

Each lesson is just one small topic. It gives you a task, a quick look at the table structure, a hint if you get stuck, and a rule to check if your answer is right. You can type multi-line queries without the prompt getting in your way, check the schema anytime, and use history or suggestions so you don't have to retype everything. The output is printed as a nice table instead of ugly raw text. And you can also show the solution without it marking the lesson as done, which is nice when you want to see what you got wrong and still type it out yourself.

The best part is how the database works underneath. It rebuilds the whole database in memory from the schema and data files every single time you try a query. So if you run a bad `UPDATE` or `DELETE`, ugh, no big deal, nothing breaks for the next try. Every attempt starts fresh, and the only thing saved on disk is a tiny progress file so you can come back to where you left off.

All the lessons live outside the python code. There is a manifest file that lists the modules, and each module is just a plain YAML file with the lessons and check rules. A single lesson looks like this:

```yaml
id: 9
title: "Limiting Results"
exercise: "Select the top 3 highest-paid employees."
hint: "Order by salary descending first, then limit."
validation_type: "results_match"
solution_query: "SELECT first_name, salary FROM employees ORDER BY salary DESC LIMIT 3;"
```

I kept it in plain YAML files on purpose. I wanted to use sqlean with a coding agent, so the agent can write new modules, hints, schemas, and fake data, add them to the manifest, and then I just sit in the terminal and practice. And since it's just simple data files, it's easy to read and fix anything the agent messes up without touching the app code.

Checking answers works in three ways depending on the lesson. Most of the time it just compares what your query returned against the expected result. Sometimes a lesson wants you to write a query a certain way, like using a specific join, so a syntax check looks for that. And for write queries that don't return any rows, it checks the database state after your query runs.

The datasets are just folders with a schema and some seed data. Right now there are two: an employees database for basic selects and filtering, and a music store database for joins. If you want a new dataset, you just drop in another folder and point lessons at it.

So yeah, it's not trying to be a full database GUI or a big learning site. It's just a safe sandbox that resets itself, a quick feedback loop, and an easy way for a coding agent to make more stuff for me to practice. I actually built this over a year ago with Gemini 2.5 Pro, and yeah, we have come a long way since then.

Source code: [github.com/shreyanzjain/sqlean](https://github.com/shreyanzjain/sqlean)
