const express = require("express");
const router = express.Router();

/* 1 Create books collection */
router.post("/collection/books", async (req, res) => {
  const db = req.app.locals.db;

  try {
    await db.createCollection("books", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: { bsonType: "string", minLength: 1 }
          }
        }
      }
    });

    res.json({ ok: 1 });
  } catch (err) {
    res.json({ message: "collection may already exist" });
  }
});

/* 2 Create authors collection implicitly */
router.post("/collection/authors", async (req, res) => {
  const db = req.app.locals.db;

  const result = await db.collection("authors").insertOne({
    name: "Author1",
    nationality: "British"
  });

  res.json(result);
});

/* 3 Create capped logs */
router.post("/collection/logs/capped", async (req, res) => {
  const db = req.app.locals.db;

  try {
    await db.createCollection("logs", {
      capped: true,
      size: 1048576
    });

    res.json({ ok: 1 });
  } catch {
    res.json({ message: "logs collection may already exist" });
  }
});

/* 4 Create index */
router.post("/collection/books/index", async (req, res) => {
  const db = req.app.locals.db;

  const result = await db.collection("books").createIndex({ title: 1 });

  res.json(result);
});

/* 5 Insert book */
router.post("/books", async (req, res) => {
  const db = req.app.locals.db;

  const result = await db.collection("books").insertOne(req.body);

  res.json(result);
});

/* 6 Insert multiple books */
router.post("/books/batch", async (req, res) => {
  const db = req.app.locals.db;

  const result = await db.collection("books").insertMany(req.body);

  res.json(result);
});

/* 7 Insert log */
router.post("/logs", async (req, res) => {
  const db = req.app.locals.db;

  const result = await db.collection("logs").insertOne(req.body);

  res.json(result);
});

/* 8 Update Future year */
router.patch("/books/Future", async (req, res) => {
  const db = req.app.locals.db;

  const result = await db.collection("books").updateOne(
    { title: "Future" },
    { $set: { year: 2022 } }
  );

  res.json(result);
});

/* 9 Find book by title */
router.get("/books/title", async (req, res) => {
  const db = req.app.locals.db;

  const result = await db
    .collection("books")
    .find({ title: req.query.title })
    .toArray();

  res.json(result);
});

/* 10 Find books between years */
router.get("/books/year", async (req, res) => {
  const db = req.app.locals.db;

  const result = await db.collection("books")
    .find({
      year: {
        $gte: parseInt(req.query.from),
        $lte: parseInt(req.query.to)
      }
    })
    .toArray();

  res.json(result);
});

/* 11 Find by genre */
router.get("/books/genre", async (req, res) => {
  const db = req.app.locals.db;

  const result = await db.collection("books")
    .find({ genres: req.query.genre })
    .toArray();

  res.json(result);
});

/* 12 Skip limit sort */
router.get("/books/skip-limit", async (req, res) => {
  const db = req.app.locals.db;

  const result = await db.collection("books")
    .find()
    .sort({ year: -1 })
    .skip(2)
    .limit(3)
    .toArray();

  res.json(result);
});

module.exports = router;