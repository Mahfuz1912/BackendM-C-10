const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();

const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// CURD-101 IS THE USERNAME AND PASSWORD

const uri =
  "mongodb+srv://CURD-101:CURD-101@cluster0.uf9fl2q.mongodb.net/?appName=Cluster0";

// const uri = "mongodb://localhost:27017";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    const gymsCollection = client
      .db("appointmentsDB")
      .collection("Appointments");

    app.post("/schedule", async (req, res) => {
      const schedules = req.body;
      console.log(schedules);
      const result = await gymsCollection.insertOne(schedules);
      res.send(result);
    });

    app.get("/schedules", async (req, res) => {
      const { seharchParams } = req.query;
      console.log(seharchParams);

      let query = {};
      if (seharchParams) {
        query = { title: { $regex: seharchParams, $options: "i" } };
      }

      const cursor = gymsCollection.find(query);
      const result = await cursor.toArray();
      res.send(result);
    });

    app.delete("/schedules/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await gymsCollection.deleteOne(query);
      res.send(result);
    });

    app.get("/schedules/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await gymsCollection.findOne(query);
      res.send(result);
    });

    app.patch("/schedules/:id", async (req, res) => {
      const id = req.params.id;
      const data = req.body;
      const query = { _id: new ObjectId(id) };
      const updateData = {
        $set: {
          date: data.date,
          time: data.time,
          title: data.title,
          day: data.day,
        },
      };
      const result = await gymsCollection.updateOne(query, updateData);
      res.send(result);
    });

    app.patch("/status/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const updateData = {
        $set: {
          isDone: true,
        },
      };
      const result = await gymsCollection.updateOne(query, updateData);
      res.send(result);
    });

    // app.put("/schedules/:id", async (req, res) => {
    //   const id = req.params.id;
    //   const data = req.body;
    //   const query = { _id: new ObjectId(id) };
    //   const updateData = {
    //     $set: {
    //       date: data.date,
    //       time: data.time,
    //       title: data.title,
    //       day: data.day,
    //     },
    //   };
    //   const options = { upsert: true };
    //   const result = await gymsCollection.updateOne(query, updateData, options);
    //   res.send(result);
    // });

    // await client.connect();
    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`Server is running on ${port} port`);
});
