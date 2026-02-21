use axum::http::Method;
use axum::{
    Json, Router,
    http::HeaderValue,
    response::sse::{Event, Sse},
    routing::{get, post},
};
use futures::{Stream, stream};
use serde::{Deserialize, Serialize};
use std::convert::Infallible;
use tower_http::cors::{Any, CorsLayer};

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt::init();

    let cors = CorsLayer::new()
        .allow_origin(["http://localhost:5173".parse::<HeaderValue>().unwrap()])
        .allow_methods([Method::GET, Method::POST, Method::OPTIONS])
        .allow_headers(Any);

    let app = Router::new()
        .route("/", get(root))
        .route("/api/chat", post(chat_handler))
        .layer(cors);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}

async fn root() -> &'static str {
    "Hello, World!"
}

#[derive(Debug, Serialize, Deserialize)]
struct Message {
    role: String,
    id: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct ChatRequest {
    messages: Vec<Message>,
}

async fn chat_handler(
    Json(req): Json<ChatRequest>,
) -> Sse<impl Stream<Item = Result<Event, Infallible>>> {
    let stream = stream::once(async { Ok(Event::default().data("test")) });

    Sse::new(stream)
}
